import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  date,
  foreignKey,
  index,
  integer,
  numeric,
  pgEnum,
  pgPolicy,
  pgRole,
  pgTable,
  smallint,
  text,
  timestamp,
  unique,
  uniqueIndex,
  uuid,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";

/*
 * Data model documented in docs/modelo-de-dados.md. [S] marks sensitive health data.
 * Every table that holds personal data has user_id with ON DELETE CASCADE, and a policy that
 * limits "app_user" to the rows of one person. A new table also needs a GRANT in its migration.
 */

/** Restricted role used by asUser(). Created by migration 0001; it has no login of its own. */
export const appUser = pgRole("app_user").existing();

/** Empty outside asUser(), which matches no row. */
const currentUserId = sql`(select nullif(current_setting('app.user_id', true), '')::uuid)`;
const ownRows = (table: string, owner: AnyPgColumn) => {
  const isOwner = sql`${owner} = ${currentUserId}`;
  return pgPolicy(`${table}_own_rows`, {
    for: "all",
    to: appUser,
    using: isOwner,
    withCheck: isOwner,
  });
};

/** Lets a person find or create their account before its id is known. Empty outside asSignIn(). */
const ownSignIn = (clerkUserId: AnyPgColumn) => {
  const isOwner = sql`${clerkUserId} = (select nullif(current_setting('app.clerk_user_id', true), ''))`;
  return pgPolicy("users_own_sign_in", {
    for: "all",
    to: appUser,
    using: isOwner,
    withCheck: isOwner,
  });
};

export const consentPurpose = pgEnum("consent_purpose", ["health_data"]);
export const screeningOutcome = pgEnum("screening_outcome", ["negative", "positive", "declined"]);
export const medication = pgEnum("medication", ["tirzepatide"]);
export const presentation = pgEnum("presentation", ["pen", "vial"]);
export const injectionSite = pgEnum("injection_site", ["abdomen", "thigh", "arm"]);
export const symptom = pgEnum("symptom", [
  "nausea",
  "vomiting",
  "constipation",
  "diarrhea",
  "fatigue",
  "abdominal_pain",
]);
export const symptomIntensity = pgEnum("symptom_intensity", ["mild", "moderate", "severe"]);
/** There is no "all good" outcome, by design. */
export const triageOutcome = pgEnum("triage_outcome", [
  "call_emergency",
  "seek_care_today",
  "contact_prescriber",
]);

/** What the person did with the account, or what was refused in it. Nothing about their health. */
export const accountEvent = pgEnum("account_event", [
  "data_exported",
  "health_records_erased",
  "recent_sign_in_required",
  "unknown_record_refused",
  "hourly_limit_reached",
]);

const id = () => uuid("id").primaryKey().defaultRandom();
const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();

/** Name and e-mail stay in Clerk. */
export const users = pgTable(
  "users",
  {
    id: id(),
    clerkUserId: text("clerk_user_id").notNull().unique(),
    adultConfirmedAt: timestamp("adult_confirmed_at", { withTimezone: true }),
    createdAt: createdAt(),
  },
  (t) => [ownRows("users", t.id), ownSignIn(t.clerkUserId)],
);

const ownerId = () =>
  uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" });

export const userPreferences = pgTable(
  "user_preferences",
  {
    userId: ownerId().primaryKey(),
    edMode: boolean("ed_mode").notNull().default(false), // [S]
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [ownRows("user_preferences", t.userId)],
);

/** Append-only: withdrawing consent fills revoked_at, it never deletes the row. */
export const consents = pgTable(
  "consents",
  {
    id: id(),
    userId: ownerId(),
    purpose: consentPurpose("purpose").notNull(),
    textVersion: text("text_version").notNull(),
    grantedAt: timestamp("granted_at", { withTimezone: true }).notNull().defaultNow(),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
  },
  (t) => [
    ownRows("consents", t.userId),
    index("consents_user_idx").on(t.userId),
    // Sending the form twice cannot create two active consents.
    uniqueIndex("consents_one_active")
      .on(t.userId, t.purpose)
      .where(sql`${t.revokedAt} is null`),
    check(
      "consents_revoked_after_granted",
      sql`${t.revokedAt} is null or ${t.revokedAt} >= ${t.grantedAt}`,
    ),
  ],
);

/** Only the outcome is kept, never the individual answers. */
export const edScreenings = pgTable(
  "ed_screenings",
  {
    id: id(),
    userId: ownerId(),
    instrument: text("instrument").notNull(),
    instrumentVersion: text("instrument_version").notNull(),
    outcome: screeningOutcome("outcome").notNull(), // [S]
    answeredAt: timestamp("answered_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [ownRows("ed_screenings", t.userId), index("ed_screenings_user_idx").on(t.userId)],
);

/**
 * Lets the person, and whoever investigates an incident, see what happened in one account.
 * Add-only: "app_user" cannot change or erase it. forget_old_activity(), created by hand in
 * migration 0005, removes what is older than 6 months.
 */
export const accountActivity = pgTable(
  "account_activity",
  {
    id: id(),
    userId: ownerId(),
    event: accountEvent("event").notNull(),
    createdAt: createdAt(),
  },
  (t) => [
    ownRows("account_activity", t.userId),
    index("account_activity_user_idx").on(t.userId, t.createdAt),
    index("account_activity_created_idx").on(t.createdAt),
  ],
);

export const treatments = pgTable(
  "treatments",
  {
    id: id(),
    userId: ownerId(),
    medication: medication("medication").notNull(), // [S]
    presentation: presentation("presentation").notNull(), // [S]
    startedOn: date("started_on").notNull(), // [S]
    endedOn: date("ended_on"), // [S]
    createdAt: createdAt(),
  },
  (t) => [
    ownRows("treatments", t.userId),
    index("treatments_user_idx").on(t.userId),
    uniqueIndex("treatments_one_active")
      .on(t.userId)
      .where(sql`${t.endedOn} is null`),
    // Target of the composite foreign keys below.
    unique("treatments_id_user_unique").on(t.id, t.userId),
    check(
      "treatments_ended_after_started",
      sql`${t.endedOn} is null or ${t.endedOn} >= ${t.startedOn}`,
    ),
  ],
);

/** History of the dose the person copied from the prescription. */
export const treatmentDoses = pgTable(
  "treatment_doses",
  {
    id: id(),
    userId: ownerId(),
    treatmentId: uuid("treatment_id").notNull(),
    doseMg: numeric("dose_mg", { precision: 4, scale: 1, mode: "number" }).notNull(), // [S]
    startedOn: date("started_on").notNull(), // [S]
    createdAt: createdAt(),
  },
  (t) => [
    ownRows("treatment_doses", t.userId),
    index("treatment_doses_user_idx").on(t.userId),
    // Informing a dose again for the same day corrects it.
    unique("treatment_doses_one_per_day").on(t.treatmentId, t.startedOn),
    // The pair stops one person's row from pointing at another person's treatment.
    foreignKey({
      name: "treatment_doses_treatment_owner_fk",
      columns: [t.treatmentId, t.userId],
      foreignColumns: [treatments.id, treatments.userId],
    }).onDelete("cascade"),
    check("treatment_doses_positive", sql`${t.doseMg} > 0`),
  ],
);

export const injections = pgTable(
  "injections",
  {
    id: id(),
    userId: ownerId(),
    treatmentId: uuid("treatment_id").notNull(),
    injectedAt: timestamp("injected_at", { withTimezone: true }).notNull(), // [S]
    doseMg: numeric("dose_mg", { precision: 4, scale: 1, mode: "number" }).notNull(), // [S]
    site: injectionSite("site").notNull(), // [S]
    notes: text("notes"), // [S]
    createdAt: createdAt(),
  },
  (t) => [
    ownRows("injections", t.userId),
    // Also stops a double tap from recording the same injection twice.
    unique("injections_user_injected_unique").on(t.userId, t.injectedAt),
    foreignKey({
      name: "injections_treatment_owner_fk",
      columns: [t.treatmentId, t.userId],
      foreignColumns: [treatments.id, treatments.userId],
    }).onDelete("cascade"),
    check("injections_dose_positive", sql`${t.doseMg} > 0`),
    check("injections_notes_length", sql`char_length(${t.notes}) <= 500`),
  ],
);

export const symptomEntries = pgTable(
  "symptom_entries",
  {
    id: id(),
    userId: ownerId(),
    symptom: symptom("symptom").notNull(), // [S]
    intensity: symptomIntensity("intensity").notNull(), // [S]
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull(), // [S]
    triageOutcome: triageOutcome("triage_outcome").notNull(), // [S]
    triageRulesVersion: text("triage_rules_version").notNull(),
    createdAt: createdAt(),
  },
  (t) => [
    ownRows("symptom_entries", t.userId),
    index("symptom_entries_user_occurred_idx").on(t.userId, t.occurredAt),
  ],
);

export const dailyCheckins = pgTable(
  "daily_checkins",
  {
    id: id(),
    userId: ownerId(),
    localDate: date("local_date").notNull(),
    hunger: smallint("hunger").notNull(), // [S]
    craving: smallint("craving").notNull(), // [S]
    createdAt: createdAt(),
  },
  (t) => [
    ownRows("daily_checkins", t.userId),
    unique("daily_checkins_user_date_unique").on(t.userId, t.localDate),
    check("daily_checkins_hunger_range", sql`${t.hunger} between 0 and 10`),
    check("daily_checkins_craving_range", sql`${t.craving} between 0 and 10`),
  ],
);

export const proteinEntries = pgTable(
  "protein_entries",
  {
    id: id(),
    userId: ownerId(),
    localDate: date("local_date").notNull(),
    grams: integer("grams").notNull(), // [S]
    createdAt: createdAt(),
  },
  (t) => [
    ownRows("protein_entries", t.userId),
    index("protein_entries_user_date_idx").on(t.userId, t.localDate),
    check("protein_entries_positive", sql`${t.grams} > 0`),
  ],
);

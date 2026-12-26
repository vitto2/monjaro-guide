CREATE TYPE "public"."consent_purpose" AS ENUM('health_data');--> statement-breakpoint
CREATE TYPE "public"."injection_site" AS ENUM('abdomen', 'thigh', 'arm');--> statement-breakpoint
CREATE TYPE "public"."medication" AS ENUM('tirzepatide');--> statement-breakpoint
CREATE TYPE "public"."presentation" AS ENUM('pen', 'vial');--> statement-breakpoint
CREATE TYPE "public"."screening_outcome" AS ENUM('negative', 'positive', 'declined');--> statement-breakpoint
CREATE TYPE "public"."symptom" AS ENUM('nausea', 'vomiting', 'constipation', 'diarrhea', 'fatigue', 'abdominal_pain');--> statement-breakpoint
CREATE TYPE "public"."symptom_intensity" AS ENUM('mild', 'moderate', 'severe');--> statement-breakpoint
CREATE TYPE "public"."triage_outcome" AS ENUM('call_emergency', 'seek_care_today', 'contact_prescriber');--> statement-breakpoint
CREATE TABLE "consents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"purpose" "consent_purpose" NOT NULL,
	"text_version" text NOT NULL,
	"granted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"revoked_at" timestamp with time zone,
	CONSTRAINT "consents_revoked_after_granted" CHECK ("consents"."revoked_at" is null or "consents"."revoked_at" >= "consents"."granted_at")
);
--> statement-breakpoint
CREATE TABLE "daily_checkins" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"local_date" date NOT NULL,
	"hunger" smallint NOT NULL,
	"craving" smallint NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "daily_checkins_user_date_unique" UNIQUE("user_id","local_date"),
	CONSTRAINT "daily_checkins_hunger_range" CHECK ("daily_checkins"."hunger" between 0 and 10),
	CONSTRAINT "daily_checkins_craving_range" CHECK ("daily_checkins"."craving" between 0 and 10)
);
--> statement-breakpoint
CREATE TABLE "ed_screenings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"instrument" text NOT NULL,
	"instrument_version" text NOT NULL,
	"outcome" "screening_outcome" NOT NULL,
	"answered_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "injections" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"treatment_id" uuid NOT NULL,
	"injected_at" timestamp with time zone NOT NULL,
	"dose_mg" numeric(4, 1) NOT NULL,
	"site" "injection_site" NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "injections_dose_positive" CHECK ("injections"."dose_mg" > 0),
	CONSTRAINT "injections_notes_length" CHECK (char_length("injections"."notes") <= 500)
);
--> statement-breakpoint
CREATE TABLE "protein_entries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"local_date" date NOT NULL,
	"grams" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "protein_entries_positive" CHECK ("protein_entries"."grams" > 0)
);
--> statement-breakpoint
CREATE TABLE "symptom_entries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"symptom" "symptom" NOT NULL,
	"intensity" "symptom_intensity" NOT NULL,
	"occurred_at" timestamp with time zone NOT NULL,
	"triage_outcome" "triage_outcome" NOT NULL,
	"triage_rules_version" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "treatment_doses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"treatment_id" uuid NOT NULL,
	"dose_mg" numeric(4, 1) NOT NULL,
	"started_on" date NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "treatment_doses_positive" CHECK ("treatment_doses"."dose_mg" > 0)
);
--> statement-breakpoint
CREATE TABLE "treatments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"medication" "medication" NOT NULL,
	"presentation" "presentation" NOT NULL,
	"started_on" date NOT NULL,
	"ended_on" date,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "treatments_id_user_unique" UNIQUE("id","user_id"),
	CONSTRAINT "treatments_ended_after_started" CHECK ("treatments"."ended_on" is null or "treatments"."ended_on" >= "treatments"."started_on")
);
--> statement-breakpoint
CREATE TABLE "user_preferences" (
	"user_id" uuid PRIMARY KEY NOT NULL,
	"ed_mode" boolean DEFAULT false NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"clerk_user_id" text NOT NULL,
	"adult_confirmed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_clerk_user_id_unique" UNIQUE("clerk_user_id")
);
--> statement-breakpoint
ALTER TABLE "consents" ADD CONSTRAINT "consents_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "daily_checkins" ADD CONSTRAINT "daily_checkins_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ed_screenings" ADD CONSTRAINT "ed_screenings_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "injections" ADD CONSTRAINT "injections_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "injections" ADD CONSTRAINT "injections_treatment_owner_fk" FOREIGN KEY ("treatment_id","user_id") REFERENCES "public"."treatments"("id","user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "protein_entries" ADD CONSTRAINT "protein_entries_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "symptom_entries" ADD CONSTRAINT "symptom_entries_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "treatment_doses" ADD CONSTRAINT "treatment_doses_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "treatment_doses" ADD CONSTRAINT "treatment_doses_treatment_owner_fk" FOREIGN KEY ("treatment_id","user_id") REFERENCES "public"."treatments"("id","user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "treatments" ADD CONSTRAINT "treatments_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_preferences" ADD CONSTRAINT "user_preferences_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "consents_user_idx" ON "consents" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "ed_screenings_user_idx" ON "ed_screenings" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "injections_user_injected_idx" ON "injections" USING btree ("user_id","injected_at");--> statement-breakpoint
CREATE INDEX "protein_entries_user_date_idx" ON "protein_entries" USING btree ("user_id","local_date");--> statement-breakpoint
CREATE INDEX "symptom_entries_user_occurred_idx" ON "symptom_entries" USING btree ("user_id","occurred_at");--> statement-breakpoint
CREATE INDEX "treatment_doses_user_idx" ON "treatment_doses" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "treatments_user_idx" ON "treatments" USING btree ("user_id");
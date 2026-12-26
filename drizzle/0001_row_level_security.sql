-- Written by hand: drizzle-kit does not generate roles or grants.
-- "app_user" cannot log in. The app switches to it inside asUser(), so its queries only reach
-- the rows of one person. Roles belong to the whole server, so it may already exist.
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'app_user') THEN
    CREATE ROLE app_user NOLOGIN;
  END IF;
END $$;--> statement-breakpoint
-- Postgres 16 and later: creating a role does not include the right to switch to it.
GRANT app_user TO CURRENT_USER;--> statement-breakpoint
GRANT USAGE ON SCHEMA public TO app_user;--> statement-breakpoint
GRANT SELECT, DELETE, UPDATE (adult_confirmed_at) ON users TO app_user;--> statement-breakpoint
-- Consent history can be added to and withdrawn, never rewritten or erased.
GRANT SELECT, INSERT, UPDATE (revoked_at) ON consents TO app_user;--> statement-breakpoint
GRANT SELECT, INSERT ON ed_screenings TO app_user;--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON
  user_preferences, treatments, treatment_doses, injections, symptom_entries, daily_checkins, protein_entries
  TO app_user;--> statement-breakpoint
ALTER TABLE "consents" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "daily_checkins" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "ed_screenings" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "injections" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "protein_entries" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "symptom_entries" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "treatment_doses" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "treatments" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "user_preferences" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "users" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY "consents_own_rows" ON "consents" AS PERMISSIVE FOR ALL TO "app_user" USING ("consents"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid)) WITH CHECK ("consents"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid));--> statement-breakpoint
CREATE POLICY "daily_checkins_own_rows" ON "daily_checkins" AS PERMISSIVE FOR ALL TO "app_user" USING ("daily_checkins"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid)) WITH CHECK ("daily_checkins"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid));--> statement-breakpoint
CREATE POLICY "ed_screenings_own_rows" ON "ed_screenings" AS PERMISSIVE FOR ALL TO "app_user" USING ("ed_screenings"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid)) WITH CHECK ("ed_screenings"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid));--> statement-breakpoint
CREATE POLICY "injections_own_rows" ON "injections" AS PERMISSIVE FOR ALL TO "app_user" USING ("injections"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid)) WITH CHECK ("injections"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid));--> statement-breakpoint
CREATE POLICY "protein_entries_own_rows" ON "protein_entries" AS PERMISSIVE FOR ALL TO "app_user" USING ("protein_entries"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid)) WITH CHECK ("protein_entries"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid));--> statement-breakpoint
CREATE POLICY "symptom_entries_own_rows" ON "symptom_entries" AS PERMISSIVE FOR ALL TO "app_user" USING ("symptom_entries"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid)) WITH CHECK ("symptom_entries"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid));--> statement-breakpoint
CREATE POLICY "treatment_doses_own_rows" ON "treatment_doses" AS PERMISSIVE FOR ALL TO "app_user" USING ("treatment_doses"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid)) WITH CHECK ("treatment_doses"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid));--> statement-breakpoint
CREATE POLICY "treatments_own_rows" ON "treatments" AS PERMISSIVE FOR ALL TO "app_user" USING ("treatments"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid)) WITH CHECK ("treatments"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid));--> statement-breakpoint
CREATE POLICY "user_preferences_own_rows" ON "user_preferences" AS PERMISSIVE FOR ALL TO "app_user" USING ("user_preferences"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid)) WITH CHECK ("user_preferences"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid));--> statement-breakpoint
CREATE POLICY "users_own_rows" ON "users" AS PERMISSIVE FOR ALL TO "app_user" USING ("users"."id" = (select nullif(current_setting('app.user_id', true), '')::uuid)) WITH CHECK ("users"."id" = (select nullif(current_setting('app.user_id', true), '')::uuid));
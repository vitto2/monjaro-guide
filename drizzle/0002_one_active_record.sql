DROP INDEX "injections_user_injected_idx";--> statement-breakpoint
CREATE UNIQUE INDEX "consents_one_active" ON "consents" USING btree ("user_id","purpose") WHERE "consents"."revoked_at" is null;--> statement-breakpoint
CREATE UNIQUE INDEX "treatments_one_active" ON "treatments" USING btree ("user_id") WHERE "treatments"."ended_on" is null;--> statement-breakpoint
ALTER TABLE "injections" ADD CONSTRAINT "injections_user_injected_unique" UNIQUE("user_id","injected_at");--> statement-breakpoint
ALTER TABLE "treatment_doses" ADD CONSTRAINT "treatment_doses_one_per_day" UNIQUE("treatment_id","started_on");
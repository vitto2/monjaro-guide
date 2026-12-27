CREATE TYPE "public"."account_event" AS ENUM('data_exported', 'health_records_erased', 'recent_sign_in_required', 'unknown_record_refused', 'hourly_limit_reached');--> statement-breakpoint
CREATE TABLE "account_activity" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"event" "account_event" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "account_activity" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "account_activity" ADD CONSTRAINT "account_activity_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "account_activity_user_idx" ON "account_activity" USING btree ("user_id","created_at");--> statement-breakpoint
CREATE INDEX "account_activity_created_idx" ON "account_activity" USING btree ("created_at");--> statement-breakpoint
CREATE POLICY "account_activity_own_rows" ON "account_activity" AS PERMISSIVE FOR ALL TO "app_user" USING ("account_activity"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid)) WITH CHECK ("account_activity"."user_id" = (select nullif(current_setting('app.user_id', true), '')::uuid));--> statement-breakpoint
-- Written by hand from here on. People can read and add to their history, never change or erase it.
GRANT SELECT, INSERT ON account_activity TO app_user;--> statement-breakpoint
-- Runs as the owner of the table, because "app_user" cannot delete from it. It takes no input and
-- only removes what is past the 6 months promised in the privacy policy, from every account.
CREATE FUNCTION forget_old_activity() RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path = '' AS $$
  DELETE FROM public.account_activity WHERE created_at < now() - interval '6 months';
$$;--> statement-breakpoint
REVOKE ALL ON FUNCTION forget_old_activity() FROM PUBLIC;--> statement-breakpoint
GRANT EXECUTE ON FUNCTION forget_old_activity() TO app_user;

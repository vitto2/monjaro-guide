-- The first visit creates the account as app_user too, so the app no longer needs to be the database owner.
CREATE POLICY "users_own_sign_in" ON "users" AS PERMISSIVE FOR ALL TO "app_user" USING ("users"."clerk_user_id" = (select nullif(current_setting('app.clerk_user_id', true), ''))) WITH CHECK ("users"."clerk_user_id" = (select nullif(current_setting('app.clerk_user_id', true), '')));--> statement-breakpoint
GRANT INSERT ON users TO app_user;

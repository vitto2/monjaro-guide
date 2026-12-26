import type { ReactNode } from "react";
import { SiteShell } from "@/components/site-shell";

/** Public pages never load Clerk or the database, so they stay up if either one fails. */
export default function PublicLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}

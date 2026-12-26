import { ChevronRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { IconBadge } from "./icon-badge";

/** A whole row that opens another page: icon, name and one line of context. */
export function TileLink({
  href,
  icon,
  title,
  note,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  note: string;
}) {
  return (
    <Link
      href={href}
      className="@container flex min-h-18 flex-wrap items-center gap-4 card p-4 transition-colors duration-150 hover:border-primary"
    >
      <IconBadge icon={icon} />
      <span className="min-w-0 flex-1 basis-40">
        <span className="block font-display leading-tight font-semibold">{title}</span>
        <span className="block text-pretty text-muted">{note}</span>
      </span>
      <ChevronRight aria-hidden="true" className="hidden size-5 shrink-0 text-primary @3xs:block" />
    </Link>
  );
}

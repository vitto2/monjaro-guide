import { ChevronRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

/** Rows that open other pages, together on one sheet: icon, name and one line of context. */
export function LinkList({
  items,
}: {
  items: { href: string; icon: LucideIcon; title: string; note: string }[];
}) {
  return (
    <ul data-stagger className="divide-y divide-border overflow-clip card">
      {items.map(({ href, icon: Icon, title, note }) => (
        <li key={href} className="@container">
          <Link
            href={href}
            className="group flex min-h-20 flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 -outline-offset-3 transition-colors duration-150 hover:bg-primary-soft active:bg-primary-soft"
          >
            <Icon aria-hidden="true" strokeWidth={1.75} className="size-6 shrink-0 text-primary" />
            <span className="min-w-0 flex-1 basis-40">
              <span className="block font-display text-lg leading-tight font-semibold">
                {title}
              </span>
              <span className="mt-0.5 block text-pretty text-muted">{note}</span>
            </span>
            <ChevronRight
              aria-hidden="true"
              className="hidden size-5 shrink-0 text-primary transition-[translate] duration-200 group-hover:translate-x-1 @3xs:block"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/** Top of every page except Today and the emergency page: a deep band with the title. */
export function PageHeader({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: LucideIcon;
  children?: ReactNode;
}) {
  return (
    <div
      data-deep
      className="@container -mx-4 -mt-6 bg-deep px-4 py-6 text-surface md:mx-0 md:mt-0 md:rounded-xl md:px-6"
    >
      <div className="flex items-center justify-between gap-4">
        <h1 className="min-w-0 text-title font-semibold">{title}</h1>
        <Icon
          aria-hidden="true"
          strokeWidth={1.5}
          className="hidden size-7 shrink-0 text-deep-passed @xs:block"
        />
      </div>
      {children && <div className="mt-2 max-w-[56ch] text-pretty text-deep-text">{children}</div>}
    </div>
  );
}

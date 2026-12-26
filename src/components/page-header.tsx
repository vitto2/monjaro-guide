import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/** Top of every account page, in the color of the day. */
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
    <div className="@container relative -mx-4 -mt-6 overflow-hidden rounded-b-[2rem] bg-today px-4 py-7 md:mx-0 md:mt-0 md:rounded-[2rem] md:px-8">
      <Icon
        aria-hidden="true"
        strokeWidth={1.5}
        className="absolute right-3 -bottom-4 hidden size-22 text-surface opacity-70 @xs:block"
      />
      <h1 className="relative max-w-[18ch] text-title font-extrabold @xs:pr-22">{title}</h1>
      {children && (
        <div className="relative mt-2 max-w-[52ch] text-pretty @xs:pr-22">{children}</div>
      )}
    </div>
  );
}

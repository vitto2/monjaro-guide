import type { ReactNode } from "react";

/** Top of every page except the home page, Today and the emergency page: the title on the dark ground. */
export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div data-deep className="-mt-6 band pt-4 pb-8 on-deep md:-mt-8 md:pt-8 md:pb-10">
      <h1 className="max-w-[20ch] text-title font-medium">{title}</h1>
      {children && <div className="mt-3 max-w-[56ch] text-pretty text-deep-text">{children}</div>}
    </div>
  );
}

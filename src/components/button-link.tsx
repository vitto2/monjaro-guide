import type { ReactNode } from "react";

const VARIANTS = {
  primary: "bg-primary text-surface hover:bg-primary-hover active:bg-primary-hover",
  secondary:
    "border border-primary bg-surface text-primary hover:bg-primary-soft active:bg-primary-soft",
  danger:
    "border border-emergency bg-surface text-emergency hover:bg-emergency hover:text-surface active:bg-emergency active:text-surface",
  /** The two below are for the dark ground only, and "ink" for the accent ground. */
  accent: "bg-accent text-foreground hover:bg-accent-hover active:bg-accent-hover",
  inverse: "border border-deep-track bg-deep text-surface hover:bg-deep-panel active:bg-deep-panel",
  ink: "bg-deep text-surface hover:bg-deep-panel active:bg-deep-panel",
} as const;

export const buttonClass = (variant: keyof typeof VARIANTS) =>
  `inline-flex min-h-13 items-center justify-center gap-2 rounded-xl px-6 py-3 text-center font-display text-base leading-tight font-semibold transition-[background-color,border-color,color,scale] duration-150 active:scale-[0.98] cursor-pointer disabled:cursor-wait disabled:opacity-70 ${VARIANTS[variant]}`;

/**
 * A plain anchor on purpose. Moving from a public page to an account page needs a full page
 * load, because each group has its own security policy and the public one blocks Clerk.
 */
export function ButtonLink({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: keyof typeof VARIANTS;
  children: ReactNode;
}) {
  return (
    <a href={href} className={buttonClass(variant)}>
      {children}
    </a>
  );
}

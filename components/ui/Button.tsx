import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
};

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "border-mythos-accent-gold bg-mythos-accent-gold text-mythos-accent-contrast hover:opacity-90",
  ghost:
    "border-mythos-border-primary bg-mythos-overlay-buttonGhost text-mythos-text-primary hover:border-mythos-accent-gold hover:text-mythos-accent-gold",
};

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full border px-6 py-3 text-app-13 font-semibold tracking-app-10 uppercase transition duration-press active:scale-press ${variantStyles[variant]}`}
    >
      {children}
    </a>
  );
}

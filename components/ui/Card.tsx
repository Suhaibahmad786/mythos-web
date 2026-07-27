import type { CSSProperties, PropsWithChildren, ReactNode } from "react";

type CardProps = PropsWithChildren<{
  className?: string;
  as?: "div" | "article";
  header?: ReactNode;
  style?: CSSProperties;
}>;

export function Card({ children, className = "", as = "div", header, style }: CardProps) {
  const Component = as;

  return (
    <Component
      style={style}
      className={`mb-3 overflow-hidden rounded-card border border-mythos-border-primary bg-mythos-bg-secondary p-4 shadow-card transition duration-press active:scale-press ${className}`}
    >
      {header}
      {children}
    </Component>
  );
}

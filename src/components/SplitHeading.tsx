import type { ReactNode } from "react";

export default function SplitHeading({
  as: Tag = "h2",
  className = "",
  children,
}: {
  as?: "h1" | "h2" | "h3";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={`split ${className}`}>
      <span className="split-line">{children}</span>
    </Tag>
  );
}

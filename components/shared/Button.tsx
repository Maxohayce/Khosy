import { ReactNode } from "react";

export default function Button({
  children,
  variant = "primary",
  className = "",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "inverted";
  className?: string;
}) {
  const styles = {
    primary: "ui-bg-brand-strong ui-text-on-brand font-bold",
    secondary: "ui-bg-card ui-text-primary",
    outline:
      "border ui-border-strong ui-bg-shell ui-text-primary ui-hover-border-strong transition-colors",
    inverted: "bg-white text-black",
  };

  return (
    <button
      className={`px-6 py-3 text-[10px] tracking-[0.15em] uppercase ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

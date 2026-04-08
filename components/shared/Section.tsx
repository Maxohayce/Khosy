import { ReactNode } from "react";

export default function Section({ children, id, className = "" }: { children: ReactNode, id?: string, className?: string }) {
  return (
    <section id={id} className={`py-20 px-6 max-w-7xl mx-auto ${className}`}>
      {children}
    </section>
  );
}

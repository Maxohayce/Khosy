import { ReactNode } from "react";

export default function Card({ children }: { children: ReactNode }) {
  return (
    <div className="ui-bg-card border border-white/10 p-5">{children}</div>
  );
}

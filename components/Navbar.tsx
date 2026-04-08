import { Scale } from "lucide-react";
import Button from "./shared/Button";

export default function Navbar() {
  return (
    <header className="ui-bg-shell border-b ui-border-default">
      <nav className="flex w-full items-center justify-between gap-5 p-5">
        <div className="ui-text-brand flex shrink-0 items-center gap-2">
          <Scale size={14} strokeWidth={1.75} />
          <span className="font-serif text-[2rem] font-semibold leading-none tracking-[0.02em] uppercase">
            The Sovereign Archive
          </span>
        </div>

        <div className="ui-text-nav flex-1 items-center justify-end gap-10 text-[11px] font-semibold uppercase tracking-[0.14em] md:flex">
          <a href="#" className="ui-border-brand ui-text-brand border-b pb-1">
            Archive
          </a>
          <a href="#" className="ui-hover-text-brand pb-1 transition-colors">
            Jurisdictions
          </a>
          <a href="#" className="ui-hover-text-brand pb-1 transition-colors">
            Impact
          </a>
          <a href="#" className="ui-hover-text-brand pb-1 transition-colors">
            Narrative
          </a>
        </div>

        <div className="shrink-0 md:block">
          <Button
            variant="primary"
            className="px-8 py-[0.6rem] text-[10px] tracking-[0.16em]"
          >
            Request Services
          </Button>
        </div>
      </nav>
    </header>
  );
}

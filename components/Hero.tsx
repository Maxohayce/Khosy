import Image from "next/image";
import Section from "./shared/Section";
import Button from "./shared/Button";

export default function Hero() {
  return (
    <Section className="max-w-[1400px] py-10 md:py-14">
      <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-[1.08fr_1fr]">
        <div className="flex flex-col justify-center">
          <p className="ui-text-muted mb-6 text-[11px] font-semibold uppercase tracking-[0.34em]">
            LEGAL COUNSEL & STRATEGIC ADVISOR
          </p>

          <h1 className="ui-text-brand-strong mb-9 font-serif text-[3.8rem] italic leading-[0.95] md:text-[5.9rem] lg:text-[6.2rem]">
            STRATEGIC.
            <br />
            PRACTICAL.
            <br />
            INNOVATIVE.
          </h1>

          <div className="ui-border-strong mb-10 border-l pl-6">
            <p className="ui-text-brand-soft max-w-md font-serif text-[2rem] italic leading-[1.2] md:text-[2.2rem]">
              Dedicated to navigating the complexities of emerging markets
              through legal precision and ethical governance.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              className="px-8 py-3 text-[10px] tracking-[0.16em]"
            >
              View Case Studies
            </Button>
            <Button
              variant="outline"
              className="px-8 py-3 text-[10px] tracking-[0.16em]"
            >
              Curriculum Vitae
            </Button>
          </div>
        </div>

        <div className="ui-bg-shell-muted relative h-[610px] w-full overflow-hidden border ui-border-default md:h-[620px]">
          <Image
            src="/images/portrait.png"
            alt="Portrait"
            fill
            className="object-cover object-center grayscale contrast-125 brightness-90"
          />
          <div className="ui-bg-hero-overlay-start absolute inset-y-0 left-0 w-40"></div>
          <div className="ui-bg-hero-overlay-panel absolute left-[15%] top-[22%] h-[48%] w-[30%]"></div>
          <div className="ui-border-strong absolute -bottom-4 right-5 h-4 w-24 border-b"></div>
        </div>
      </div>
    </Section>
  );
}

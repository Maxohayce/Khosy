import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Vision from "@/components/Vision";
import Jurisdictions from "@/components/Jurisdictions";
import Impact from "@/components/Impact";
import Foundations from "@/components/Foundations";
import Contact from "@/components/Contact";

export default function Page() {
  return (
    <>
      <div className="ui-bg-shell border-b ui-border-soft">
        <Navbar />
        <div className="ui-bg-hero-gradient border-y ui-border-subtle">
          <Hero />
        </div>
      </div>
      <Vision />
      <Jurisdictions />
      <Impact />
      <Foundations />
      <Contact />
    </>
  );
}

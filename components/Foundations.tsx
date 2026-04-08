import Section from "./shared/Section";
import SectionHeader from "./shared/SectionHeader";
import { education } from "@/lib/data";

export default function Foundations() {
  return (
    <Section>
      <SectionHeader title="Foundations of Law" />

      <div className="space-y-4 text-sm">
        {education.map((item, i) => (
          <div key={i} className="border-b border-neutral-800 pb-3">
            <p className="text-white">{item.school}</p>
            <p className="text-gray-400 text-xs">{item.degree}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

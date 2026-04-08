import Section from "./shared/Section";
import SectionHeader from "./shared/SectionHeader";
import Card from "./shared/Card";
import { impact } from "@/lib/data";

export default function Impact() {
  return (
    <Section>
      <SectionHeader title="Human Impact" />

      <div className="space-y-4">
        {impact.map((item, i) => (
          <Card key={i}>
            <h4 className="text-sm text-[#c6a96b]">{item.title}</h4>
            <p className="text-xs text-gray-400">{item.desc}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

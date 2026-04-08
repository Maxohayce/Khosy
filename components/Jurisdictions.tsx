import Section from "./shared/Section";
import SectionHeader from "./shared/SectionHeader";
import Card from "./shared/Card";
import { jurisdictions } from "@/lib/data";

export default function Jurisdictions() {
  return (
    <Section>
      <SectionHeader title="Core Jurisdictions" />

      <div className="space-y-6">
        {jurisdictions.map((item, i) => (
          <Card key={i}>
            <h3 className="text-lg text-[#c6a96b] mb-2">{item.title}</h3>
            <ul className="text-sm text-gray-400 space-y-1">
              {item.items.map((x, idx) => (
                <li key={idx}>{x}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}

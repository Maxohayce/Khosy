export default function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10">
      <h2 className="ui-text-heading-accent mb-2 text-2xl">{title}</h2>
      {subtitle && <p className="ui-text-secondary text-sm">{subtitle}</p>}
    </div>
  );
}

export default function SectionHeader({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-6">
      <span className="label-uppercase">{label}</span>
      <h2 className="font-serif text-[28px] font-bold text-[#111111] mt-1">{title}</h2>
      <div className="border-b border-[#e0e0e0] mt-4" />
    </div>
  );
}

const opinions = [
  {
    quote:
      "Don't organize one drawer at a time — map every zone in the room first, then assign each item a single home. Systems fail when storage is added piecemeal instead of planned as a whole.",
    name: "Maria S.",
    title: "Professional Home Organizer",
  },
  {
    quote:
      "Microfiber's split fibers trap dust electrostatically instead of just pushing it around like cotton does. Once you switch for glass and electronics, you'll never go back to a regular rag.",
    name: "James K.",
    title: "Cleaning Products Specialist",
  },
  {
    quote:
      "Weekly cleaning maintains a baseline, but it's the monthly deep clean — baseboards, vents, under furniture — that actually prevents long-term buildup. Skip it and the weekly routine stops being enough.",
    name: "Anna R.",
    title: "Interior & Tidiness Consultant",
  },
  {
    quote:
      "The single biggest mistake I see is buying suction power without matching the brush roll to the floor. A motorized roller built for carpet can scatter debris across hardwood instead of collecting it.",
    name: "David L.",
    title: "Vacuum Engineer",
  },
  {
    quote:
      "You don't need harsh chemicals for 90% of household cleaning. Diluted vinegar, baking soda, and a quality microfiber cloth handle most surfaces without leaving residue or fumes behind.",
    name: "Sophie T.",
    title: "Eco Cleaning Expert",
  },
  {
    quote:
      "Give every kitchen drawer exactly one job. The moment a drawer holds utensils, batteries, and rubber bands at once, it's only a matter of weeks before it's cluttered again.",
    name: "Chris M.",
    title: "Home Storage Designer",
  },
];

export default function ExpertOpinions() {
  return (
    <section style={{ background: "#f9f9f7" }} className="py-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-10">
          <h2 className="font-serif text-[32px] font-bold italic text-[#1a1a1a]">Expert Opinions</h2>
          <p className="text-[15px] text-[#555555] mt-2">
            Practical advice from cleaning and organization professionals.
          </p>
          <div style={{ width: 40, height: 3, background: "#3a7d44" }} className="mt-3" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {opinions.map((o) => (
            <div
              key={o.name}
              style={{ borderLeft: "3px solid #3a7d44" }}
              className="bg-white pl-6 pr-5 py-5 rounded-[2px]"
            >
              <p className="font-serif italic text-[16px] text-[#1a1a1a] leading-[1.6]">&ldquo;{o.quote}&rdquo;</p>
              <p className="text-[12px] uppercase tracking-[0.08em] font-semibold text-[#3a7d44] mt-4">
                {o.name} — {o.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

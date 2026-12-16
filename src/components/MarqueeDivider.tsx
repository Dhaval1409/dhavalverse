export function MarqueeDivider() {
  const items = [
    'Build the Stack · Own the Craft',
    'Functional Engineering',
    'UI/UX Systems',
    'Fun Visual Experiments',
    'Next.js & Node.js',
    'Dhaval Bodar',
  ];

  return (
    <div className="overflow-hidden border-b border-[#E6E8F0] bg-white py-3.5" aria-hidden="true">
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-semibold tracking-wider text-[#52586A] uppercase">
        {[...items, ...items, ...items].map((label, idx) => (
          <span key={`${label}-${idx}`} className="inline-flex items-center gap-8">
            <span>{label}</span>
            <span className="text-[#2348D6]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

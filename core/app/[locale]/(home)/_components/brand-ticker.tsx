'use client';

const ITEMS = [
  'DEALERSHIPS',
  'DETAIL SHOPS',
  'AUTO AUCTIONS',
  'BODY SHOPS',
  'MARINAS',
  'FLEET SERVICES',
  'CAR WASHES',
  'RENTAL AGENCIES',
];

export function BrandTicker() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <section className="bg-[#00134e] py-12 overflow-hidden">
      <div
        className="flex gap-16 whitespace-nowrap animate-[scrollLeft_25s_linear_infinite]"
        aria-hidden="true"
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-barlow-condensed font-semibold italic text-[32px] text-white/30 tracking-[3.2px] uppercase shrink-0"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

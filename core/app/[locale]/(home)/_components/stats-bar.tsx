const stats = [
  { value: '75+', label: 'YEARS OF EXPERTISE' },
  { value: '600+', label: 'MASTER FORMULAS' },
  { value: '10k+', label: 'ACTIVE DETAILERS' },
];

export function StatsBar() {
  return (
    <section className="bg-white border-t border-b border-[#e2e8f0] py-24">
      <div className="mx-auto max-w-[1440px] px-12">
        <div className="grid grid-cols-3 gap-5">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2">
              <span className="font-barlow-condensed font-bold text-[72px] text-[#f26522] tracking-[-1.44px] leading-[72px]">
                {stat.value}
              </span>
              <span className="font-barlow-condensed font-medium text-[14px] text-[#00134e] tracking-[1.4px] uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

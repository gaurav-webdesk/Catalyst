const imgYears = 'https://www.figma.com/api/mcp/asset/3c8f1d33-8ae1-442a-a3e0-30994746212a';
const imgVoc = 'https://www.figma.com/api/mcp/asset/1de9adbc-d780-49e2-b2f0-b9a044eff2c4';
const imgBodyShop = 'https://www.figma.com/api/mcp/asset/770d0906-f2c1-4a5c-814a-3ae0f44a8a6d';
const imgNationwide = 'https://www.figma.com/api/mcp/asset/3a83fe75-09cf-4dec-bf61-e82565a97f5a';

const badges = [
  {
    icon: imgYears,
    title: '75+ YEARS',
    body: 'Unmatched heritage in automotive reconditioning.',
  },
  {
    icon: imgVoc,
    title: 'VOC COMPLIANT',
    body: 'Eco-friendly formulas without compromising performance.',
  },
  {
    icon: imgBodyShop,
    title: 'BODY-SHOP SAFE',
    body: 'Silicone-free options for professional environments.',
  },
  {
    icon: imgNationwide,
    title: 'NATIONWIDE',
    body: 'Largest distribution network across North America.',
  },
];

export function TrustBadges() {
  return (
    <section className="bg-[#f3f4f5] py-24">
      <div className="mx-auto max-w-[1440px] px-12">
        <div className="grid grid-cols-4 gap-5">
          {badges.map((badge) => (
            <div
              key={badge.title}
              className="relative overflow-hidden backdrop-blur-[10px] bg-white/70 border border-white/30 rounded-[8px] px-[41px] pt-[41px] pb-[65px] flex flex-col gap-4"
            >
              <img src={badge.icon} alt="" className="w-7 h-7 object-contain shrink-0" />
              <h3 className="font-barlow-condensed font-semibold text-[32px] text-[#00134e] uppercase leading-[38px]">
                {badge.title}
              </h3>
              <p className="font-barlow text-[16px] text-[#516072] leading-[24px]">{badge.body}</p>
              {/* Shine effect */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(136.76deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 60%, rgba(255,255,255,0) 100%)',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

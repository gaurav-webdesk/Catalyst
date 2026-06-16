import Link from 'next/link';

const imgCeramicCoatings =
  'https://www.figma.com/api/mcp/asset/9c668f0f-2f3c-47a8-bd8e-13ecd64224f4';
const imgWaxesSealants =
  'https://www.figma.com/api/mcp/asset/6aef15d6-6793-46bd-bb85-0045d1ceee27';
const imgCompounds =
  'https://www.figma.com/api/mcp/asset/23526e46-c637-4253-960f-598b4caab34e';
const imgInteriorCare =
  'https://www.figma.com/api/mcp/asset/c05c700d-859a-4bdc-a0ce-bd0246e16d91';
const imgAccessories =
  'https://www.figma.com/api/mcp/asset/7c7a49e7-ca8c-4d9c-bf3f-59bb53e47d60';

interface Category {
  name: string;
  sub?: string;
  image: string;
  href: string;
  colSpan: string;
}

const categories: Category[] = [
  {
    name: 'CERAMIC COATINGS',
    sub: 'Ultra-durable nanotech protection.',
    image: imgCeramicCoatings,
    href: '/shop-all',
    colSpan: 'col-span-8',
  },
  {
    name: 'WAXES & SEALANTS',
    image: imgWaxesSealants,
    href: '/shop-all',
    colSpan: 'col-span-4',
  },
  {
    name: 'COMPOUNDS',
    image: imgCompounds,
    href: '/shop-all',
    colSpan: 'col-span-4',
  },
  {
    name: 'INTERIOR CARE',
    image: imgInteriorCare,
    href: '/shop-all',
    colSpan: 'col-span-4',
  },
  {
    name: 'ACCESSORIES',
    image: imgAccessories,
    href: '/shop-all',
    colSpan: 'col-span-4',
  },
];

export function ShopByCategory() {
  return (
    <section className="bg-white px-12 py-24">
      <div className="mx-auto max-w-[1440px]">
        {/* Heading */}
        <div className="flex flex-col items-center gap-4 mb-16">
          <h2 className="font-barlow-condensed font-semibold text-[40px] text-[#00134e] tracking-[0.4px] uppercase">
            SHOP BY CATEGORY
          </h2>
          <div className="w-24 h-[4px] bg-[#f26522]" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-12 gap-8 h-[800px]">
          {/* Row 1 */}
          <Link
            href={categories[0]!.href}
            className="col-span-8 relative rounded-[8px] overflow-hidden shadow-[0px_40px_40px_0px_rgba(0,19,78,0.04)] group"
          >
            <img
              src={categories[0]!.image}
              alt={categories[0]!.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,19,78,0.8)] to-[rgba(0,19,78,0)]" />
            <div className="absolute bottom-8 left-8">
              <h3 className="font-barlow-condensed font-semibold text-[32px] text-white uppercase leading-[38px]">
                {categories[0]!.name}
              </h3>
              {categories[0]!.sub && (
                <p className="font-barlow text-[16px] text-white/70 mt-1">{categories[0]!.sub}</p>
              )}
            </div>
            <div className="absolute inset-0 rounded-[8px] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.5)]" />
          </Link>

          <Link
            href={categories[1]!.href}
            className="col-span-4 relative rounded-[8px] overflow-hidden shadow-[0px_40px_40px_0px_rgba(0,19,78,0.04)] group"
          >
            <img
              src={categories[1]!.image}
              alt={categories[1]!.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,19,78,0.8)] to-[rgba(0,19,78,0)]" />
            <div className="absolute bottom-8 left-8">
              <h3 className="font-barlow-condensed font-semibold text-[32px] text-white uppercase leading-[38px]">
                {categories[1]!.name}
              </h3>
            </div>
            <div className="absolute inset-0 rounded-[8px] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.5)]" />
          </Link>

          {/* Row 2 */}
          {categories.slice(2).map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="col-span-4 relative rounded-[8px] overflow-hidden shadow-[0px_40px_40px_0px_rgba(0,19,78,0.04)] group"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,19,78,0.8)] to-[rgba(0,19,78,0)]" />
              <div className="absolute bottom-8 left-8">
                <h3 className="font-barlow-condensed font-semibold text-[32px] text-white uppercase leading-[38px]">
                  {cat.name}
                </h3>
              </div>
              <div className="absolute inset-0 rounded-[8px] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.5)]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

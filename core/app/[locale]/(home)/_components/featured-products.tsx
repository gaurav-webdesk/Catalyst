import Link from 'next/link';

import type { CarbriteProduct } from '../page-data';

const imgBodyShopSafe =
  'https://www.figma.com/api/mcp/asset/d0d40546-ec0e-48d1-8b0e-83725615eacd';
const imgVocCompliant =
  'https://www.figma.com/api/mcp/asset/8486264d-e022-4e8b-a32e-e327540f6c1d';
const imgPhosphateFree =
  'https://www.figma.com/api/mcp/asset/9a50eeff-9788-46a2-895e-44e97498b557';
const imgNpeFree = 'https://www.figma.com/api/mcp/asset/9014e5a5-7730-46e5-8077-57afceac39d6';

const qualityBadges = [
  { label: 'BODY SHOP SAFE', icon: imgBodyShopSafe, bg: 'bg-[rgba(242,101,34,0.1)]' },
  { label: 'VOC COMPLIANT', icon: imgVocCompliant, bg: 'bg-[#dcfce7]' },
  { label: 'PHOSPHATE FREE', icon: imgPhosphateFree, bg: 'bg-[#fee2e2]' },
  { label: 'NPE FREE', icon: imgNpeFree, bg: 'bg-[#dbeafe]' },
];

interface Props {
  products: CarbriteProduct[];
}

export function FeaturedProducts({ products }: Props) {
  return (
    <section className="bg-white pt-24">
      <div className="mx-auto max-w-[1440px] px-12 flex flex-col gap-16">
        {/* Heading */}
        <h2 className="font-barlow-condensed font-bold text-[40px] text-[#00134e] tracking-[-2px] uppercase">
          FEATURED PRODUCTS
        </h2>

        {/* Products grid */}
        <div className="grid grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="flex flex-col">
              {/* Image card */}
              <div className="bg-white border border-[#f3f4f6] rounded-sm p-8 flex items-center justify-center mb-6 aspect-square">
                {product.image ? (
                  <img
                    src={product.image.src}
                    alt={product.image.alt || product.name}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full bg-[#f3f4f5] rounded-sm" />
                )}
              </div>

              {/* Info */}
              <div className="flex flex-col gap-4">
                <h3 className="font-barlow-condensed font-bold italic text-[18px] text-[#00134e] uppercase leading-[28px]">
                  {product.name}
                </h3>
                {product.sku && (
                  <p className="font-barlow text-[12px] text-[#6b7280] tracking-[1.2px] uppercase">
                    SKU: {product.sku}
                  </p>
                )}
                {product.price && (
                  <div className="flex items-center gap-2">
                    <span className="font-barlow font-bold text-[16px] text-[#00134e]">
                      {product.price}
                    </span>
                    {product.salePrice && (
                      <span className="font-barlow text-[14px] text-[#6b7280] line-through">
                        {product.salePrice}
                      </span>
                    )}
                  </div>
                )}
                <Link
                  href={product.href}
                  className="bg-[#f26522] flex items-center justify-center py-4 rounded-sm font-barlow-condensed font-bold text-[14px] text-white tracking-[1.4px] uppercase hover:bg-[#d9551a] transition-colors"
                >
                  VIEW DETAILS
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Quality badges bar */}
        <div className="border-t border-[#f3f4f6] flex items-center justify-center gap-12 py-10 pb-10">
          {qualityBadges.map((badge) => (
            <div key={badge.label} className="flex items-center gap-3">
              <div
                className={`${badge.bg} w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0`}
              >
                <img src={badge.icon} alt="" className="w-5 h-5 object-contain" />
              </div>
              <span className="font-barlow-condensed font-bold italic text-[14px] text-[#00134e] uppercase">
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

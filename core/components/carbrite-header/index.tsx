import Link from 'next/link';
import { cache } from 'react';

import { getSessionCustomerAccessToken } from '~/auth';
import { client } from '~/client';
import { graphql, readFragment } from '~/client/graphql';
import { HeaderLinksFragment } from '~/components/header/fragment';
import { TAGS } from '~/client/tags';
import { GetLinksAndSectionsQuery } from '~/app/[locale]/(default)/page-data';
import { getCartId } from '~/lib/cart';
import { revalidate } from '~/client/revalidate-target';

const imgSds = 'https://www.figma.com/api/mcp/asset/f2fde76d-128b-499e-be87-629ac6062830';
const imgDistributor = 'https://www.figma.com/api/mcp/asset/152f4c09-3095-4cab-8e24-aec86e1e57ce';
const imgLogin = 'https://www.figma.com/api/mcp/asset/c31e3c55-92ab-4fce-a8a1-43232f2c9064';
const imgCart = 'https://www.figma.com/api/mcp/asset/6cb9eacb-9837-4d00-96f1-a12786899cef';

const GetCartCountQuery = graphql(`
  query CarbriteGetCartCountQuery($cartId: String) {
    site {
      cart(entityId: $cartId) {
        entityId
        lineItems {
          totalQuantity
        }
      }
    }
  }
`);

const getCartCount = cache(async (): Promise<number | null> => {
  const cartId = await getCartId();

  if (!cartId) return null;

  const customerAccessToken = await getSessionCustomerAccessToken();

  const response = await client.fetch({
    document: GetCartCountQuery,
    variables: { cartId },
    customerAccessToken,
    fetchOptions: { cache: 'no-store', next: { tags: [TAGS.cart] } },
  });

  return response.data.site.cart?.lineItems.totalQuantity ?? null;
});

interface NavCategory {
  name: string;
  path: string;
  children: Array<{
    name: string;
    path: string;
    children: Array<{ name: string; path: string }>;
  }>;
}

const getCategoryTree = cache(async (): Promise<NavCategory[]> => {
  try {
    const customerAccessToken = await getSessionCustomerAccessToken();

    const { data: response } = await client.fetch({
      document: GetLinksAndSectionsQuery,
      customerAccessToken,
      validateCustomerAccessToken: false,
      fetchOptions: customerAccessToken ? { cache: 'no-store' } : { next: { revalidate } },
    });

    return readFragment(HeaderLinksFragment, response).site.categoryTree as NavCategory[];
  } catch {
    return [];
  }
});

export const CarbriteHeader = async () => {
  const [cartCount, categories] = await Promise.all([getCartCount(), getCategoryTree()]);

  return (
    <header className="w-full shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] relative z-50">
      {/* Row 1: Announcement bar */}
      <div className="bg-[#00ff88] px-12 py-2">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          <p className="font-barlow text-[12px] tracking-[1.8px] uppercase text-black">
            CAR BRITE SELECT™ PRODUCTS NOW AVAILABLE!{' '}
            <a href="#" className="underline font-barlow">
              LEARN MORE »
            </a>
          </p>
          <p className="font-barlow text-[12px] tracking-[1.8px] uppercase text-black">
            CONTACT US:{' '}
            <span className="font-barlow">INFO@CARBRITE.COM</span>
          </p>
        </div>
      </div>

      {/* Row 2: Brand + Utility */}
      <div className="bg-[#00134e] px-12 py-4">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          <Link
            href="/"
            className="font-barlow-condensed font-bold text-[32px] text-white tracking-[-1.6px] uppercase leading-[38px]"
          >
            CAR BRITE
          </Link>
          <div className="flex items-center gap-8">
            <Link href="/sds" className="flex flex-col items-center gap-1">
              <img src={imgSds} alt="" className="h-5 w-4 object-contain" />
              <span className="font-barlow text-[10px] text-center text-white/60 tracking-[-0.5px] uppercase leading-[11px]">
                SAFETY DATA
                <br />
                SHEETS
              </span>
            </Link>
            <Link href="/distributor-locator" className="flex flex-col items-center gap-1">
              <img src={imgDistributor} alt="" className="h-5 w-4 object-contain" />
              <span className="font-barlow text-[10px] text-center text-white/60 tracking-[-0.5px] uppercase leading-[11px]">
                FIND A
                <br />
                DISTRIBUTOR
              </span>
            </Link>
            <Link href="/login" className="flex flex-col items-center gap-1">
              <img src={imgLogin} alt="" className="h-4 w-4 object-contain" />
              <span className="font-barlow text-[10px] text-white/60 tracking-[-0.5px] uppercase">
                LOG IN
              </span>
            </Link>
            <Link
              href="/cart"
              className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-sm px-4 py-2 hover:bg-white/20 transition-colors"
            >
              <img src={imgCart} alt="" className="h-5 w-5 object-contain" />
              <span className="font-barlow text-[12px] text-white tracking-[1.2px] uppercase">
                CART{cartCount != null && cartCount > 0 ? ` (${cartCount})` : ' (0)'}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Row 3: Navigation */}
      <div className="bg-[rgba(0,19,78,0.95)] border-t border-white/10 px-12 py-0">
        <nav className="mx-auto max-w-[1440px]">
          <ul className="flex items-center justify-center">
            {/* Home — always first */}
            <li>
              <Link
                href="/"
                className="block px-5 py-4 font-barlow-condensed font-medium text-[14px] tracking-[1.4px] uppercase text-white hover:text-[#f26522] transition-colors"
              >
                HOME
              </Link>
            </li>

            {/* BC categories with mega-menu dropdowns */}
            {categories.map((cat) => (
              <li key={cat.path} className="group relative">
                <Link
                  href={cat.path}
                  className="flex items-center gap-1 px-5 py-4 font-barlow-condensed font-medium text-[14px] tracking-[1.4px] uppercase text-white hover:text-[#f26522] transition-colors"
                >
                  {cat.name}
                  {cat.children.length > 0 && (
                    <svg
                      className="w-3 h-3 opacity-60 group-hover:rotate-180 transition-transform duration-200"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  )}
                </Link>

                {/* Dropdown mega menu */}
                {cat.children.length > 0 && (
                  <div className="absolute top-full left-0 min-w-[200px] bg-[#00134e] border-t-2 border-[#f26522] shadow-xl hidden group-hover:block z-50">
                    <ul className="py-2">
                      {cat.children.map((child) => (
                        <li key={child.path} className="group/child relative">
                          <Link
                            href={child.path}
                            className="flex items-center justify-between px-5 py-3 font-barlow text-[13px] text-white/90 hover:text-[#f26522] hover:bg-white/5 transition-colors whitespace-nowrap"
                          >
                            {child.name}
                            {child.children.length > 0 && (
                              <svg
                                className="w-3 h-3 opacity-60 ml-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 5l7 7-7 7"
                                />
                              </svg>
                            )}
                          </Link>

                          {/* Level 3 flyout */}
                          {child.children.length > 0 && (
                            <div className="absolute top-0 left-full min-w-[180px] bg-[#00134e] border-t-2 border-[#f26522] shadow-xl hidden group-hover/child:block">
                              <ul className="py-2">
                                {child.children.map((grandchild) => (
                                  <li key={grandchild.path}>
                                    <Link
                                      href={grandchild.path}
                                      className="block px-5 py-3 font-barlow text-[13px] text-white/90 hover:text-[#f26522] hover:bg-white/5 transition-colors whitespace-nowrap"
                                    >
                                      {grandchild.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}

            {/* Fixed utility links */}
            {[
              { label: 'DISTRIBUTOR LOCATOR', href: '/distributor-locator' },
              { label: 'CONTACT US', href: '/contact-us' },
              { label: 'GEAR STORE', href: '/gear-store' },
            ].map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="block px-5 py-4 font-barlow-condensed font-medium text-[14px] tracking-[1.4px] uppercase text-white hover:text-[#f26522] transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

import { removeEdgesAndNodes } from '@bigcommerce/catalyst-client';
import {
  SiFacebook,
  SiInstagram,
  SiPinterest,
  SiX,
  SiYoutube,
  SiTiktok,
} from '@icons-pack/react-simple-icons';
import Link from 'next/link';
import { cache, JSX } from 'react';

import { GetLinksAndSectionsQuery, LayoutQuery } from '~/app/[locale]/(default)/page-data';
import { getSessionCustomerAccessToken } from '~/auth';
import { client } from '~/client';
import { readFragment } from '~/client/graphql';
import { FooterFragment, FooterSectionsFragment } from '~/components/footer/fragment';
import { revalidate } from '~/client/revalidate-target';

const imgPayments = 'https://www.figma.com/api/mcp/asset/04435784-c225-4c8c-87b0-721a98e221ba';

const socialIconMap: Record<string, JSX.Element> = {
  Facebook: <SiFacebook title="Facebook" />,
  Instagram: <SiInstagram title="Instagram" />,
  YouTube: <SiYoutube title="YouTube" />,
  TikTok: <SiTiktok title="TikTok" />,
  Twitter: <SiX title="Twitter" />,
  X: <SiX title="X" />,
  Pinterest: <SiPinterest title="Pinterest" />,
};

const getFooterData = cache(async () => {
  const { data } = await client.fetch({
    document: LayoutQuery,
    fetchOptions: { next: { revalidate } },
  });
  return readFragment(FooterFragment, data).site;
});

const getFooterSections = cache(async () => {
  const customerAccessToken = await getSessionCustomerAccessToken();

  const { data } = await client.fetch({
    document: GetLinksAndSectionsQuery,
    customerAccessToken,
    validateCustomerAccessToken: false,
    fetchOptions: customerAccessToken ? { cache: 'no-store' } : { next: { revalidate } },
  });

  return readFragment(FooterSectionsFragment, data).site;
});

export const CarbriteFooter = async () => {
  const [footerData, sections] = await Promise.all([getFooterData(), getFooterSections()]);

  const storeName = footerData.settings?.storeName ?? 'Car Brite';
  const currentYear = new Date().getFullYear();

  const socialLinks = (footerData.settings?.socialMediaLinks ?? [])
    .filter((s) => socialIconMap[s.name])
    .map((s) => ({ icon: socialIconMap[s.name]!, href: s.url, label: s.name }));

  const categoryLinks = sections.categoryTree.map((c) => ({ label: c.name, href: c.path }));

  const pageLinks = removeEdgesAndNodes(sections.content.pages).map((page) => ({
    label: page.name,
    href: page.__typename === 'ExternalLinkPage' ? page.link : (page as { path: string }).path,
  }));

  return (
    <footer className="bg-[#e1e3e4]">
      <div className="mx-auto max-w-[1440px] px-12 py-12">
        {/* Main footer grid */}
        <div className="grid grid-cols-4 gap-8 pb-12">
          {/* Brand + social column */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="font-barlow-condensed font-bold text-[32px] text-[#00134e] tracking-[-1.6px] uppercase">
                {storeName}
              </h3>
              <p className="font-barlow text-[14px] text-black leading-[20px]">
                Premium professional detailing solutions since 1947.
              </p>
              {footerData.settings?.contact?.address && (
                <p className="font-barlow text-[13px] text-[#516072] leading-[20px]">
                  {footerData.settings.contact.address}
                </p>
              )}
              {footerData.settings?.contact?.phone && (
                <a
                  href={`tel:${footerData.settings.contact.phone}`}
                  className="font-barlow text-[13px] text-[#516072] hover:text-[#f26522] transition-colors"
                >
                  {footerData.settings.contact.phone}
                </a>
              )}
            </div>
            {socialLinks.length > 0 && (
              <div className="flex items-center gap-3 flex-wrap">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-black/20 rounded-sm flex items-center justify-center text-[#00134e] hover:text-[#f26522] hover:border-[#f26522] transition-colors"
                  >
                    <span className="w-5 h-5 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4">
                      {social.icon}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Categories column (dynamic from BC) */}
          <div className="flex flex-col gap-6">
            <h4 className="font-barlow-condensed font-bold text-[14px] text-[#00134e] tracking-[1.4px] uppercase">
              CATEGORIES
            </h4>
            <ul className="flex flex-col gap-4">
              {categoryLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-barlow font-medium text-[14px] text-black hover:text-[#f26522] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages column (dynamic from BC) */}
          <div className="flex flex-col gap-6">
            <h4 className="font-barlow-condensed font-bold text-[14px] text-[#00134e] tracking-[1.4px] uppercase">
              INFORMATION
            </h4>
            <ul className="flex flex-col gap-4">
              {pageLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-barlow font-medium text-[14px] text-black hover:text-[#f26522] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-barlow-condensed font-bold text-[14px] text-[#00134e] tracking-[1.4px] uppercase">
              JOIN THE ELITE
            </h4>
            <p className="font-barlow text-[14px] text-black leading-[22px]">
              Subscribe for technical insights and professional-only offers.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 bg-white border border-[#d1d5db] rounded-l-sm px-4 py-3 font-barlow text-[16px] placeholder:text-[#9ca3af] outline-none focus:border-[#f26522]"
              />
              <button
                type="submit"
                className="bg-[#f26522] px-6 py-3 rounded-r-sm font-barlow-condensed font-bold text-[12px] text-white tracking-[1.2px] uppercase hover:bg-[#d9551a] transition-colors"
              >
                SUBSCRIBE
              </button>
            </div>
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                className="mt-0.5 w-4 h-4 border border-[#d1d5db] rounded-sm shrink-0"
              />
              <p className="font-barlow font-semibold text-[10px] text-[#4b5563] uppercase">
                I have read and agree to the{' '}
                <Link href="/privacy-policy" className="text-[#f26522] underline">
                  PRIVACY POLICY
                </Link>{' '}
                and the{' '}
                <Link href="/terms-of-service" className="text-[#f26522] underline">
                  TERMS OF USE
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-black/10 pt-8 flex items-center justify-between">
          <p className="font-barlow font-semibold text-[12px] text-black tracking-[0.6px] uppercase">
            COPYRIGHT {currentYear} {storeName.toUpperCase()}. ALL RIGHTS RESERVED.
          </p>
          <img src={imgPayments} alt="Accepted payment methods" className="h-6 object-contain" />
        </div>
      </div>
    </footer>
  );
};

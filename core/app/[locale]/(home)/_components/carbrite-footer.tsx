import Link from 'next/link';

const imgFacebook = 'https://www.figma.com/api/mcp/asset/4a3de63d-2e49-4d26-997d-1ae9b8980a85';
const imgInstagram = 'https://www.figma.com/api/mcp/asset/d12f7cdd-085f-4827-9ec2-e6202bb19897';
const imgYoutube = 'https://www.figma.com/api/mcp/asset/1dad6044-12cb-47eb-913f-25e53721d47d';
const imgTiktok = 'https://www.figma.com/api/mcp/asset/a4c79fdd-37f4-4428-a150-512b4d5699d7';
const imgTwitter = 'https://www.figma.com/api/mcp/asset/69e1f00c-1a5a-44b3-849f-4e1753a3152c';
const imgPayments = 'https://www.figma.com/api/mcp/asset/04435784-c225-4c8c-87b0-721a98e221ba';

const socialLinks = [
  { icon: imgFacebook, href: '#', label: 'Facebook' },
  { icon: imgInstagram, href: '#', label: 'Instagram' },
  { icon: imgYoutube, href: '#', label: 'YouTube' },
  { icon: imgTiktok, href: '#', label: 'TikTok' },
  { icon: imgTwitter, href: '#', label: 'X / Twitter' },
];

const policies = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms Of Service', href: '/terms-of-service' },
  { label: 'Sales Terms', href: '/sales-terms' },
];

const information = [
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Careers', href: '/careers' },
  { label: 'SDS & California SB-258', href: '/sds' },
];

const bottomLinks = [
  { label: 'REFUND POLICY', href: '/refund-policy' },
  { label: 'PRIVACY POLICY', href: '/privacy-policy' },
  { label: 'TERMS OF SERVICE', href: '/terms-of-service' },
  { label: 'SHIPPING POLICY', href: '/shipping-policy' },
];

export function CarbriteFooter() {
  return (
    <footer className="bg-[#e1e3e4]">
      <div className="mx-auto max-w-[1440px] px-12 py-12">
        {/* Main footer grid */}
        <div className="grid grid-cols-4 gap-8 pb-12">
          {/* Brand column */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="font-barlow-condensed font-bold text-[32px] text-[#00134e] tracking-[-1.6px] uppercase">
                CAR BRITE
              </h3>
              <p className="font-barlow text-[14px] text-black leading-[20px]">
                Premium professional detailing solutions since 1947.
              </p>
            </div>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 border border-black/20 rounded-sm flex items-center justify-center hover:border-[#f26522] transition-colors"
                >
                  <img src={social.icon} alt={social.label} className="w-5 h-5 object-contain" />
                </a>
              ))}
            </div>
          </div>

          {/* Policies column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-barlow-condensed font-bold text-[14px] text-[#00134e] tracking-[1.4px] uppercase">
              POLICIES
            </h4>
            <ul className="flex flex-col gap-4">
              {policies.map((p) => (
                <li key={p.label}>
                  <Link
                    href={p.href}
                    className="font-barlow font-medium text-[14px] text-black hover:text-[#f26522] transition-colors"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-barlow-condensed font-bold text-[14px] text-[#00134e] tracking-[1.4px] uppercase">
              INFORMATION
            </h4>
            <ul className="flex flex-col gap-4">
              {information.map((item) => (
                <li key={item.label}>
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
                className="flex-1 bg-white border border-[#d1d5db] rounded-l-sm px-4 py-3 font-barlow text-[16px] text-[#9ca3af] placeholder:text-[#9ca3af] outline-none focus:border-[#f26522]"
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
        <div className="border-t border-black/10 pt-8 flex flex-col items-center gap-4">
          <div className="flex items-center justify-between w-full">
            <p className="font-barlow font-semibold text-[12px] text-black tracking-[0.6px] uppercase">
              COPYRIGHT 2026 CARBRITE. ALL RIGHTS RESERVED.
            </p>
            <div className="flex items-center gap-4">
              {bottomLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-barlow font-semibold text-[12px] text-[#516072] tracking-[0.6px] uppercase hover:text-[#f26522] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          {/* Payment logos */}
          <img src={imgPayments} alt="Accepted payment methods" className="h-6 object-contain" />
        </div>
      </div>
    </footer>
  );
}

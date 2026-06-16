import Link from 'next/link';

const imgSds = 'https://www.figma.com/api/mcp/asset/f2fde76d-128b-499e-be87-629ac6062830';
const imgDistributor = 'https://www.figma.com/api/mcp/asset/152f4c09-3095-4cab-8e24-aec86e1e57ce';
const imgLogin = 'https://www.figma.com/api/mcp/asset/c31e3c55-92ab-4fce-a8a1-43232f2c9064';
const imgCart = 'https://www.figma.com/api/mcp/asset/6cb9eacb-9837-4d00-96f1-a12786899cef';

const navLinks = [
  { label: 'HOME', href: '/' },
  { label: 'PRODUCTS', href: '/shop-all' },
  { label: 'LEARNING CENTER', href: '/learning-center' },
  { label: 'COMMUNITY', href: '/community' },
  { label: 'DISTRIBUTOR LOCATOR', href: '/distributor-locator' },
  { label: 'CONTACT US', href: '/contact-us' },
  { label: 'GEAR STORE', href: '/gear-store' },
];

export function CarbriteHeader() {
  return (
    <header className="w-full shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]">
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
              className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-sm px-4 py-2"
            >
              <img src={imgCart} alt="" className="h-5 w-5 object-contain" />
              <span className="font-barlow text-[12px] text-white tracking-[1.2px] uppercase">
                CART (0)
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Row 3: Navigation */}
      <div className="bg-[rgba(0,19,78,0.95)] border-t border-white/10 px-12 py-4">
        <nav className="mx-auto max-w-[1440px]">
          <ul className="flex items-center justify-center gap-12">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`font-barlow-condensed font-medium text-[14px] tracking-[1.4px] uppercase transition-colors ${
                    link.label === 'HOME'
                      ? 'text-[#f26522]'
                      : 'text-white hover:text-[#f26522]'
                  }`}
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
}

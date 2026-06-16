import Link from 'next/link';

const imgHero = 'https://www.figma.com/api/mcp/asset/df634020-0243-4384-8492-0551e99fb300';

export function Hero() {
  return (
    <section className="relative w-full h-[730px] overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={imgHero}
          alt="Car detailing professional"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(0,19,78,0.6)] via-[rgba(0,19,78,0.2)] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,19,78,0.25)] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full px-14 flex items-center">
        <div className="w-[582px] backdrop-blur-[2px] bg-white/5 border border-white/10 rounded-[8px] p-[41px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] flex flex-col gap-8">
          {/* "Established" badge */}
          <div className="self-start backdrop-blur-[6px] bg-white/10 border border-white/30 rounded-[12px] px-[21px] py-[7px]">
            <span className="font-barlow-condensed font-medium text-[14px] text-[#f26522] tracking-[2.8px] uppercase">
              ESTABLISHED 1947
            </span>
          </div>

          {/* Heading */}
          <div className="font-barlow-condensed font-bold text-[72px] text-[#00134e] tracking-[-1.44px] uppercase leading-[1]">
            <p>PROFESSIONAL</p>
            <p>DETAILING</p>
            <p>PRODUCTS TRUSTED</p>
            <p>SINCE 1947</p>
          </div>

          {/* Body */}
          <p className="font-barlow text-[18px] text-[#516072] leading-[1.6]">
            Join us to explore our bold new direction and how we&apos;re empowering customers to
            win — with smarter solutions, proven quality, and a renewed commitment to excellence.
          </p>

          {/* CTAs */}
          <div className="flex gap-4 pt-2">
            <a
              href="#"
              className="bg-[#f26522] border-2 border-[#f26522] px-[42px] py-[18px] font-barlow-condensed font-medium text-[14px] text-white tracking-[1.4px] uppercase shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] hover:bg-[#d9551a] transition-colors"
            >
              WATCH NOW
            </a>
            <Link
              href="/shop-all"
              className="border-2 border-[#00134e] px-[42px] py-[18px] font-barlow-condensed font-medium text-[14px] text-[#00134e] tracking-[1.4px] uppercase hover:bg-[#00134e] hover:text-white transition-colors"
            >
              EXPLORE PRODUCTS
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

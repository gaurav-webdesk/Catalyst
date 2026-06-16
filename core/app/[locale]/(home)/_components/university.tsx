const imgPaintCorrection =
  'https://www.figma.com/api/mcp/asset/7ab7e9bc-b014-4c19-ac32-cab1ec131466';
const imgInteriorPreservation =
  'https://www.figma.com/api/mcp/asset/f24d0c3c-1f96-4e1e-a7bb-99373bc2fced';

const videos = [
  {
    title: 'ADVANCED PAINT CORRECTION',
    image: imgPaintCorrection,
  },
  {
    title: 'INTERIOR PRESERVATION TECHNIQUES',
    image: imgInteriorPreservation,
  },
];

export function University() {
  return (
    <section className="bg-[#00134e] py-24">
      <div className="mx-auto max-w-[1440px] px-12 flex flex-col gap-16">
        {/* Header row */}
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="font-barlow-condensed font-semibold text-[40px] text-white tracking-[0.4px] uppercase leading-[44px]">
              CAR BRITE UNIVERSITY
            </h2>
            <p className="font-barlow text-[16px] text-white/60">
              Master the art of detailing with our expert guides.
            </p>
          </div>
          <a
            href="#"
            className="bg-[#f26522] px-8 py-3 rounded-sm font-barlow-condensed font-medium text-[16px] text-white tracking-[1.6px] uppercase hover:bg-[#d9551a] transition-colors"
          >
            VIEW ALL VIDEOS
          </a>
        </div>

        {/* Video cards */}
        <div className="grid grid-cols-2 gap-5">
          {videos.map((video) => (
            <div
              key={video.title}
              className="relative rounded-[8px] overflow-hidden group cursor-pointer"
            >
              <img
                src={video.image}
                alt={video.title}
                className="w-full h-[327px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Play button overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-[#f26522] flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white ml-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              {/* Title bar */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                <h3 className="font-barlow-condensed font-semibold text-[32px] text-white uppercase leading-[38px]">
                  {video.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

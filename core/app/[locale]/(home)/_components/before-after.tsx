const imgBefore = 'https://www.figma.com/api/mcp/asset/ebfbaf6a-f7d4-406c-8a9e-7cf6d1501c8b';
const imgAfter = 'https://www.figma.com/api/mcp/asset/00562cf2-cef9-4bd5-aa2c-3cb59f4b4492';
const imgSliderIcon = 'https://www.figma.com/api/mcp/asset/3dcd0cdc-4351-48ca-8c6a-d259247c0ace';

export function BeforeAfter() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-[1440px] px-12 flex flex-col gap-16">
        {/* Heading */}
        <div className="flex flex-col items-center gap-2">
          <h2 className="font-barlow-condensed font-semibold text-[40px] text-[#00134e] tracking-[0.4px] uppercase text-center">
            THE TRANSFORMATION
          </h2>
          <p className="font-barlow text-[16px] text-[#516072] text-center">
            Witness the power of Car Brite professional formulas.
          </p>
        </div>

        {/* Split image */}
        <div className="relative h-[600px] rounded-[8px] overflow-hidden shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]">
          {/* After image (right half) */}
          <img
            src={imgAfter}
            alt="After Car Brite treatment"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Before image (left half) clipped */}
          <div className="absolute inset-0 right-1/2 overflow-hidden border-r-4 border-[#f26522]">
            <img
              src={imgBefore}
              alt="Before Car Brite treatment"
              className="absolute inset-0 w-[200%] h-full object-cover object-left"
            />
          </div>

          {/* Centre divider handle */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[4px] bg-[#f26522]">
            <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
              <img
                src={imgSliderIcon}
                alt="Slider"
                className="w-12 h-12 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface BigCommerceBanner {
  id: number;
  name: string;
  content: string;
  page: string;
  location: string;
  date_from: string;
  date_to: string;
  visible: string;
}

export interface CarouselSlide {
  title: string;
  description?: string;
  image?: { src: string; alt: string };
  cta?: { label: string; href: string };
}

function extractImageSrc(html: string): string | undefined {
  return html.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];
}

function extractImageAlt(html: string): string | undefined {
  return html.match(/<img[^>]+alt=["']([^"']*)["']/i)?.[1];
}

function extractLink(html: string): { href?: string; label?: string } {
  const href = html.match(/<a[^>]+href=["']([^"']+)["']/i)?.[1];
  const label = html.match(/<a[^>]*>([^<]+)<\/a>/i)?.[1]?.trim();
  return { href, label };
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function parseDescription(block: string): string {
  return stripHtml(
    block
      .replace(/<p[^>]*>\s*<img[^>]*\/?>\s*<\/p>/gi, '')
      .replace(/<p[^>]*>\s*<a[^>]*>.*?<\/a>\s*<\/p>/gi, '')
      .replace(/<h[1-6][^>]*>.*?<\/h[1-6]>/gi, ''),
  );
}

function parseSlidesFromBanner(banner: BigCommerceBanner): CarouselSlide[] {
  const content = banner.content;

  // Split into blocks — each block starts at a paragraph containing an <img>
  const blocks = content.split(/(?=<p[^>]*>\s*<img)/i).filter((b) => b.trim());

  if (blocks.length <= 1) {
    const imgSrc = extractImageSrc(content);
    const imgAlt = extractImageAlt(content);
    const { href, label } = extractLink(content);
    const description = parseDescription(content);

    return [
      {
        title: banner.name.trim(),
        ...(description && { description }),
        ...(imgSrc && { image: { src: imgSrc, alt: imgAlt ?? banner.name.trim() } }),
        ...(href && { cta: { label: label ?? 'Shop Now', href } }),
      },
    ];
  }

  // Multiple slide blocks within one banner
  return blocks.map((block) => {
    const imgSrc = extractImageSrc(block);
    const imgAlt = extractImageAlt(block);
    const { href, label } = extractLink(block);
    // Optional per-slide title via <h2> or <h3> before the image
    const headingMatch = block.match(/<h[1-6][^>]*>([^<]+)<\/h[1-6]>/i);
    const title = headingMatch?.[1]?.trim() ?? banner.name.trim();
    const description = parseDescription(block);

    return {
      title,
      ...(description && { description }),
      ...(imgSrc && { image: { src: imgSrc, alt: imgAlt ?? title } }),
      ...(href && { cta: { label: label ?? 'Shop Now', href } }),
    };
  });
}

export async function getHomeCarouselSlides(): Promise<CarouselSlide[]> {
  const storeHash = process.env.BIGCOMMERCE_STORE_HASH;
  const accessToken = process.env.BIGCOMMERCE_ACCESS_TOKEN;

  if (!storeHash || !accessToken) return [];

  try {
    const res = await fetch(
      `https://api.bigcommerce.com/stores/${storeHash}/v2/banners`,
      {
        headers: {
          'X-Auth-Token': accessToken,
          Accept: 'application/json',
        },
        next: { revalidate: 3600 },
      },
    );

    if (!res.ok) return [];

    const banners: BigCommerceBanner[] = await res.json();

    return banners
      .filter((b) => b.visible === '1' && b.page === 'home_page')
      .flatMap(parseSlidesFromBanner);
  } catch {
    return [];
  }
}

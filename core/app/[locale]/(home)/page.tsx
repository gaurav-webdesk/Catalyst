import { setRequestLocale } from 'next-intl/server';

import { Slideshow } from '~/app/[locale]/(default)/_components/slideshow';

import { BeforeAfter } from './_components/before-after';
import { BrandTicker } from './_components/brand-ticker';
import { FeaturedProducts } from './_components/featured-products';
import { ShopByCategory } from './_components/shop-by-category';
import { StatsBar } from './_components/stats-bar';
import { TrustBadges } from './_components/trust-badges';
import { University } from './_components/university';
import { getFeaturedProducts } from './page-data';

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function CarbiteHome({ params }: Props) {
  const { locale } = await params;

  setRequestLocale(locale);

  const featuredProducts = await getFeaturedProducts();

  return (
    <main className="flex-1 bg-white">
      <Slideshow />
      <BrandTicker />
      <ShopByCategory />
      <TrustBadges />
      <BeforeAfter />
      <University />
      <FeaturedProducts products={featuredProducts} />
      <StatsBar />
    </main>
  );
}

import { getTranslations } from 'next-intl/server';

import { getHomeCarouselSlides } from '~/lib/bigcommerce-carousel';
import { Slideshow as SlideshowSection } from '~/vibes/soul/sections/slideshow';

import SlideBg01 from './slide-bg-01.jpg';
import SlideBg02 from './slide-bg-02.jpg';
import SlideBg03 from './slide-bg-03.jpg';

export async function Slideshow() {
  const t = await getTranslations('Home.Slideshow');

  const defaultSlides = [
    {
      title: t('Slide01.title'),
      image: { src: SlideBg01.src, alt: t('Slide01.alt'), blurDataUrl: SlideBg01.blurDataURL },
      description: t('Slide01.description'),
      cta: { href: '/shop-all', label: t('Slide01.cta') },
    },
    {
      title: t('Slide02.title'),
      image: { src: SlideBg02.src, alt: t('Slide02.alt'), blurDataUrl: SlideBg02.blurDataURL },
      description: t('Slide02.description'),
      cta: { href: '/shop-all', label: t('Slide02.cta') },
    },
    {
      title: t('Slide03.title'),
      image: { src: SlideBg03.src, alt: t('Slide03.alt'), blurDataUrl: SlideBg03.blurDataURL },
      description: t('Slide03.description'),
      cta: { href: '/shop-all', label: t('Slide03.cta') },
    },
  ];

  const apiSlides = await getHomeCarouselSlides();
  const slides = apiSlides.length > 0 ? apiSlides : defaultSlides;

  return <SlideshowSection slides={slides} />;
}

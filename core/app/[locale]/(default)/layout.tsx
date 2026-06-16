import { setRequestLocale } from 'next-intl/server';
import { PropsWithChildren } from 'react';

import { CarbriteFooter } from '~/components/carbrite-footer';
import { CarbriteHeader } from '~/components/carbrite-header';

interface Props extends PropsWithChildren {
  params: Promise<{ locale: string }>;
}

export default async function DefaultLayout({ params, children }: Props) {
  const { locale } = await params;

  setRequestLocale(locale);

  return (
    <>
      <CarbriteHeader />

      <main>{children}</main>

      <CarbriteFooter />
    </>
  );
}

import { removeEdgesAndNodes } from '@bigcommerce/catalyst-client';
import { cache } from 'react';

import { client } from '~/client';
import { graphql } from '~/client/graphql';
import { revalidate } from '~/client/revalidate-target';

const CarbriteFeaturedProductsQuery = graphql(`
  query CarbriteFeaturedProductsQuery {
    site {
      featuredProducts(first: 4) {
        edges {
          node {
            entityId
            name
            path
            defaultImage {
              url(width: 400, lossy: true)
              altText
            }
            variants(first: 1) {
              edges {
                node {
                  sku
                }
              }
            }
            prices {
              price {
                value
                currencyCode
              }
              salePrice {
                value
                currencyCode
              }
              basePrice {
                value
                currencyCode
              }
            }
          }
        }
      }
    }
  }
`);

export interface CarbriteProduct {
  id: string;
  name: string;
  sku: string;
  image?: { src: string; alt: string };
  href: string;
  price?: string;
  salePrice?: string;
}

export const getFeaturedProducts = cache(async (): Promise<CarbriteProduct[]> => {
  const { data } = await client.fetch({
    document: CarbriteFeaturedProductsQuery,
    fetchOptions: { next: { revalidate } },
  });

  return removeEdgesAndNodes(data.site.featuredProducts).map((product) => {
    const prices = product.prices;
    const currencyCode = prices?.price?.currencyCode ?? 'USD';

    const formatPrice = (value: number) =>
      new Intl.NumberFormat('en-US', { style: 'currency', currency: currencyCode }).format(value);

    const isSale =
      prices?.salePrice?.value !== undefined &&
      prices?.basePrice?.value !== undefined &&
      prices.salePrice.value !== prices.basePrice.value;

    return {
      id: product.entityId.toString(),
      name: product.name,
      sku: removeEdgesAndNodes(product.variants).at(0)?.sku ?? '',
      image: product.defaultImage
        ? { src: product.defaultImage.url, alt: product.defaultImage.altText }
        : undefined,
      href: product.path,
      price: prices?.price?.value !== undefined ? formatPrice(prices.price.value) : undefined,
      salePrice: isSale && prices?.basePrice ? formatPrice(prices.basePrice.value) : undefined,
    };
  });
});

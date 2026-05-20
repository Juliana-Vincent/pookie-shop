import { useQuery } from '@tanstack/react-query';
import { getProducts, getProductById } from './strapi';

export const queryKeys = {
  products: {
    all: ['products'],
    detail: (id) => ['product', id],
  },
};

export function useAllProducts() {
  return useQuery({
    queryKey: queryKeys.products.all,
    queryFn: getProducts,
  });
}

export function useProductDetail(id) {
  return useQuery({
    queryKey: queryKeys.products.detail(id),
    queryFn: () => getProductById(id),
    enabled: !!id, 
  });
}
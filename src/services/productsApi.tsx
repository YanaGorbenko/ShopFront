import { api } from './api';
import type { Product } from '../types/product';

interface Props {
  page?: number;
  limit?: number;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  colors?: string[];
  sizes?: string[];
  brands?: string[];
  style?: string;
  search?: string;
  onSale?: boolean;
  isNewProduct?: boolean;
  isTop?: boolean;
  gender?: string;
}

interface ProductsResponse {
  products: Product[];
  totalCount: number;
  totalPages: number;
}

export const getProducts = async ({
  page = 1,
  limit = 18,
  category,
  minPrice,
  maxPrice,
  colors,
  sizes,
  brands,
  style,
  search,
  onSale,
  isNewProduct,
  isTop,
  gender,
}: Props): Promise<ProductsResponse> => {
  try {
    const params = new URLSearchParams();

    params.append('page', String(page));
    params.append('limit', String(limit));

    if (category) params.append('category', category);
    if (minPrice) params.append('minPrice', String(minPrice));
    if (maxPrice) params.append('maxPrice', String(maxPrice));
    if (style) params.append('style', style);
    if (search) params.append('search', search);
    if (gender) params.append('gender', gender);

    if (colors && colors.length > 0) params.append('colors', colors.join(','));
    if (sizes && sizes.length > 0) params.append('sizes', sizes.join(','));
    if (brands && brands.length > 0) params.append('brands', brands.join(','));

    if (onSale) params.append('onSale', 'true');
    if (isNewProduct) params.append('isNewProduct', 'true');
    if (isTop) params.append('isTop', 'true');

    const response = await api.get<ProductsResponse>(
      `/products?${params.toString()}`,
    );
    return response.data;
  } catch (error) {
    console.error('❌ Ошибка получения продуктов:', error);
    return { products: [], totalCount: 0, totalPages: 0 };
  }
};

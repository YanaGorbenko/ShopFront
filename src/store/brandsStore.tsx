import { create } from 'zustand';
import { type Brand } from '../types/brand.ts';
import { getBrands } from '../services/brandsApi.tsx';

interface BrandStore {
  brands: Brand[];
  isLoading: boolean;
  error: string | null;
  fetchBrands: () => Promise<void>;
}

export const useBrandsStore = create<BrandStore>((set, get) => ({
  brands: [],
  isLoading: false,
  error: null,
  fetchBrands: async () => {
    if (get().brands.length > 0) return;

    set({ isLoading: true, error: null });

    try {
      const data = await getBrands();
      set({ brands: data, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },
}));

export const brands = (state: BrandStore) => state.brands;
export const fetchBrands = (state: BrandStore) => state.fetchBrands;

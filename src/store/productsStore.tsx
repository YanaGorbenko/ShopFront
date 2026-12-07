import { create } from 'zustand';
import { getProducts } from '../services/productsApi';
import type { Product } from '../types/product';

// Тип фильтров
export interface ProductFilters {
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

interface ProductStore {
  // ==========================================
  // 1. ВИТРИНА ДЛЯ ГЛАВНОЙ СТРАНИЦЫ
  // ==========================================
  homeNewArrivals: Product[];
  homeTop: Product[];
  isHomeLoading: boolean;

  // ==========================================
  // 2. ДАННЫЕ ДЛЯ СТРАНИЦ (Shop, New, Sale)
  // ==========================================
  catalogProducts: Product[];
  totalCount: number;
  totalPages: number;
  isCatalogLoading: boolean;

  // 👇 ФИЛЬТРЫ ДЛЯ КАЖДОЙ СТРАНИЦЫ ОТДЕЛЬНО
  shopFilters: ProductFilters;
  newArrivalsFilters: ProductFilters;
  saleFilters: ProductFilters;

  error: string | null;

  // ==========================================
  // 3. МЕТОДЫ
  // ==========================================
  fetchHomeData: () => Promise<void>;

  setShopFilters: (filters: Partial<ProductFilters>) => void;
  setNewArrivalsFilters: (filters: Partial<ProductFilters>) => void;
  setSaleFilters: (filters: Partial<ProductFilters>) => void;

  fetchCatalogProducts: (filters: ProductFilters) => Promise<void>;
}

export const useProductStore = create<ProductStore>((set, get) => ({
  homeNewArrivals: [],
  homeTop: [],
  isHomeLoading: false,

  catalogProducts: [],
  totalCount: 0,
  totalPages: 0,
  isCatalogLoading: false,

  // Начальные фильтры для страниц
  shopFilters: { page: 1, limit: 12 },
  newArrivalsFilters: { page: 1, limit: 12, isNewProduct: true },
  saleFilters: { page: 1, limit: 12, onSale: true },

  error: null,

  // ==========================================
  // ЗАГРУЗКА ДЛЯ ГЛАВНОЙ (Параллельно)
  // ==========================================
  fetchHomeData: async () => {
    // Если уже загружено, не делаем повторный запрос
    if (get().homeNewArrivals.length > 0 && get().homeTop.length > 0) return;

    set({ isHomeLoading: true, error: null });
    try {
      const [newRes, topRes] = await Promise.all([
        getProducts({ isNewProduct: true, limit: 4 }),
        getProducts({ isTop: true, limit: 4 }), // 👈 Топы тоже по 4 штуки
      ]);
      set({
        homeNewArrivals: newRes.products,
        homeTop: topRes.products,
        isHomeLoading: false,
      });
    } catch (err: any) {
      set({ error: err.message, isHomeLoading: false });
    }
  },

  // ==========================================
  // ОБНОВЛЕНИЕ ФИЛЬТРОВ (При клике на чекбоксы)
  // ==========================================
  setShopFilters: newFilters =>
    set(state => ({
      // Если меняем фильтр, сбрасываем страницу на 1
      shopFilters: { ...state.shopFilters, page: 1, ...newFilters },
    })),

  setNewArrivalsFilters: newFilters =>
    set(state => ({
      newArrivalsFilters: {
        ...state.newArrivalsFilters,
        page: 1,
        ...newFilters,
      },
    })),

  setSaleFilters: newFilters =>
    set(state => ({
      saleFilters: { ...state.saleFilters, page: 1, ...newFilters },
    })),

  // ==========================================
  // ЗАГРУЗКА ДЛЯ СТРАНИЦ (Shop, New, Sale)
  // ==========================================
  fetchCatalogProducts: async filters => {
    set({ isCatalogLoading: true, error: null });
    try {
      const data = await getProducts(filters);
      set({
        catalogProducts: data.products,
        totalCount: data.totalCount,
        totalPages: data.totalPages,
        isCatalogLoading: false,
      });
    } catch (err: any) {
      set({ error: err.message, isCatalogLoading: false });
    }
  },
}));

export const fetchHomeData = (state: ProductStore) => state.fetchHomeData;
export const homeNewArrivals = (state: ProductStore) => state.homeNewArrivals;
export const homeTop = (state: ProductStore) => state.homeTop;
export const isHomeLoading = (state: ProductStore) => state.isHomeLoading;

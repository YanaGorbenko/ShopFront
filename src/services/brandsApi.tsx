import type { Brand } from '../types/brand';
import { api } from './api';

export const getBrands = async () => {
  try {
    const response = await api.get<Brand[]>(`/brands`);
    console.log(response);
    return response.data;
  } catch (error) {
    console.error('❌ Error retrieving brands:', error);
    return [];
  }
};

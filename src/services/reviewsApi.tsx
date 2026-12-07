import type { Review } from '../types/review';
import { api } from './api';

export const getTopReviews = async () => {
  try {
    const response = await api.get<Review[]>(`/reviews/top?limit=9`);
    console.log(response);
    return response.data;
  } catch (error) {
    console.error('❌ Error retrieving reviews:', error);
    return [];
  }
};

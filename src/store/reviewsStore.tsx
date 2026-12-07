import { create } from 'zustand';
import { type Review } from '../types/review.ts';
import { getTopReviews } from '../services/reviewsApi.tsx';

interface ReviewStore {
  reviews: Review[];
  topReviews: Review[];
  isLoading: boolean;
  error: string | null;
  fetchTopReviews: () => Promise<void>;
}

export const useReviewStore = create<ReviewStore>((set, get) => ({
  reviews: [],
  topReviews: [],
  isLoading: false,
  error: null,
  fetchTopReviews: async () => {
    if (get().topReviews.length > 0) return;

    set({ isLoading: true, error: null });

    try {
      const data = await getTopReviews();
      set({ topReviews: data, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },
}));

export const topReviews = (state: ReviewStore) => state.topReviews;
export const fetchTopReviews = (state: ReviewStore) => state.fetchTopReviews;

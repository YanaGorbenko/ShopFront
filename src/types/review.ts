export interface Review {
  _id: string;
  userId: { _id: string; name: string };
  productId: string;
  comment: string;
  grade: number;
  createdAt: string;
  updatedAt: string;
}

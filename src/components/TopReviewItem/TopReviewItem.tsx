import type { Review } from '../../types/review';
import { Rating } from '../Rating/Rating';
import spriteUrl from '../../assets/sprite.svg';
import css from './TopReviewItem.module.css';

interface Props {
  review: Review;
}
export const TopReviewItem = ({ review }: Props) => {
  return (
    <div className={css.card}>
      <Rating rating={review.grade} />
      <div className={css.nameBox}>
        <p className={css.name}>{review.userId.name}</p>
        <svg className={css.svg}>
          <use href={`${spriteUrl}#icon-checkmark`}></use>
        </svg>
      </div>
      <p>{review.comment}</p>
    </div>
  );
};

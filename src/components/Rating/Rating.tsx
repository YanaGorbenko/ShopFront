import spriteUrl from '../../assets/sprite.svg'; // проверь путь к спрайту
import styles from './Rating.module.css';

interface Props {
  rating: number;
}

export const Rating = ({ rating }: Props) => {
  const percent = (rating / 5) * 100;

  return (
    <div className={styles.wrapper}>
      <div className={styles.starsContainer}>
        <div className={styles.emptyStars}>
          {[...Array(5)].map((_, i) => (
            <svg key={i} className={styles.star}>
              <use href={`${spriteUrl}#icon-star`}></use>
            </svg>
          ))}
        </div>

        <div className={styles.fullStars} style={{ width: `${percent}%` }}>
          {[...Array(5)].map((_, i) => (
            <svg key={i} className={styles.star}>
              <use href={`${spriteUrl}#icon-star`}></use>
            </svg>
          ))}
        </div>
      </div>

      <span className={styles.ratingText}>{rating} / 5</span>
    </div>
  );
};

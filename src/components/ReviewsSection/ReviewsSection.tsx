import { topReviews, useReviewStore } from '../../store/reviewsStore';
import spriteUrl from '../../assets/sprite.svg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import css from './ReviewSection.module.css';
import { TopReviewItem } from '../TopReviewItem/TopReviewItem';

export const ReviewsSection = () => {
  const topRev = useReviewStore(topReviews);

  return (
    <section className={css.sectionReview}>
      <div>
        <div className={css.topOfSection}>
          <h2 className={css.title}>OUR HAPPY CUSTOMERS</h2>
          <div className={css.buttonBox}>
            <button className="swiper-button-prev-custom">
              <svg width="24" height="24" fill="black">
                <use href={`${spriteUrl}#icon-arrow-left2`}></use>
              </svg>
            </button>
            <button className="swiper-button-next-custom">
              <svg width="24" height="24" fill="black">
                <use href={`${spriteUrl}#icon-arrow-right2`}></use>
              </svg>
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={3} // 👈 Показываем ровно 3 карточки
          slidesPerGroup={1} // 👈 Листаем по 1 штуке
          centeredSlides={false}
          loop={true}
          loopAdditionalSlides={3}
          initialSlide={1} // 👈 Бесконечность (нужно минимум 6 карточек в базе)
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          className={css.swiper}
        >
          {topRev.map(review => (
            <SwiperSlide key={review._id} className={css.slide}>
              <TopReviewItem review={review} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

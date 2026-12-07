import { useNavigate } from 'react-router';
import searchIcon from '../../assets/sprite.svg';
import css from './HeroSection.module.css';

export const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className={css.hero}>
      <div className={css.box}>
        <div className={css.textBox}>
          <h1 className={css.title}> FIND CLOTHES THAT MATCHES YOUR STYLE </h1>
          <p className={css.text}>
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>
          <button className={css.shopBtn} onClick={() => navigate('/shop')}>
            Shop Now{' '}
          </button>
        </div>
        <ul className={css.boxList}>
          <li className={css.listItem}>
            <h3 className={css.listTitle}>200+</h3>
            <p className={css.listText}>International Brands</p>
          </li>
          <li className={`${css.listItem} ${css.left}`}>
            <h3 className={css.listTitle}>2,000+</h3>
            <p className={css.listText}>High-Quality Products</p>
          </li>
          <li className={`${css.listItem} ${css.left}`}>
            <h3 className={css.listTitle}>30,000+</h3>
            <p className={css.listText}>Happy Customers</p>
          </li>
        </ul>
      </div>

      <div className={css.starBox}>
        <svg className={css.star1}>
          <use href={`${searchIcon}#icon-starBlack`}></use>
        </svg>
        <svg className={css.star2}>
          <use href={`${searchIcon}#icon-starBlack`}></use>
        </svg>
      </div>
    </section>
  );
};

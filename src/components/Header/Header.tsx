import spriteUrl from '../../assets/sprite.svg';
import { Link } from 'react-router';
import { SearchBar } from '../SearchBar/SearchBar.tsx';
import { Navigation } from '../Navigation/Navigation.tsx';
import css from './Header.module.css';
export const Header = () => {
  return (
    <div className={css.header}>
      <div>
        <Link to="/">
          <svg className={css.logo}>
            <use href={`${spriteUrl}#icon-SHOPCO`}></use>
          </svg>
        </Link>
      </div>
      <div>
        <Navigation />
      </div>
      <div>
        <SearchBar />
      </div>

      <div className={css.icons}>
        <Link to="/">
          <svg className={css.menuSvg}>
            <use href={`${spriteUrl}#icon-shop`}></use>
          </svg>
        </Link>
        <Link to="/">
          <svg className={css.menuSvg}>
            <use href={`${spriteUrl}#icon-account`}></use>
          </svg>
        </Link>
      </div>
    </div>
  );
};

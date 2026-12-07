import { NavLink } from 'react-router';
import css from './Navigation.module.css';
import spriteUrl from '../../assets/sprite.svg';
import { useState } from 'react';

export const Navigation = () => {
  const [isShopOpen, setIsShopOpen] = useState(false);
  return (
    <nav className={css.nav}>
      <ul className={css.list}>
        <li className={css.item} onClick={() => setIsShopOpen(!isShopOpen)}>
          <button className={css.shopBtn}>
            Shop
            <svg width="12" height="12" className={css.arrow}>
              <use
                href={`${spriteUrl}#${isShopOpen ? 'icon-arrowUp' : 'icon-arrowDown'}`}
              ></use>
            </svg>
          </button>

          {isShopOpen && (
            <div className={css.megaMenu}>
              <div className={css.megaColumn}>
                <h4 className={css.megaTitle}>By Gender</h4>
                <NavLink to="/catalog?gender=Men" className={css.megaLink}>
                  Men
                </NavLink>
                <NavLink to="/catalog?gender=Women" className={css.megaLink}>
                  Women
                </NavLink>
                <NavLink to="/catalog?gender=Unisex" className={css.megaLink}>
                  Unisex
                </NavLink>
              </div>

              <div className={css.megaColumn}>
                <h4 className={css.megaTitle}>By Style</h4>
                <NavLink to="/catalog?style=Casual" className={css.megaLink}>
                  Casual
                </NavLink>
                <NavLink to="/catalog?style=Formal" className={css.megaLink}>
                  Formal
                </NavLink>
                <NavLink to="/catalog?style=Gym" className={css.megaLink}>
                  Gym
                </NavLink>
                <NavLink to="/catalog?style=Party" className={css.megaLink}>
                  Party
                </NavLink>
              </div>
            </div>
          )}
        </li>
        <li className={css.item}>
          <NavLink to="/onSale" className={css.link}>
            On Sale
          </NavLink>
        </li>
        <li className={css.item}>
          <NavLink to="/newArrivals" className={css.link}>
            New Arrivals
          </NavLink>
        </li>
        <li className={css.item}>
          <NavLink to="/brands" className={css.link}>
            Brands
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

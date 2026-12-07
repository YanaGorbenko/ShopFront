import { brands, useBrandsStore } from '../../store/brandsStore';
import type { Brand } from '../../types/brand';
import css from './LogosSection.module.css';

export const LogosSection = () => {
  const allBrands = useBrandsStore(brands);
  return (
    <section className={css.section}>
      <ul className={css.logosList}>
        {allBrands.map((brand: Brand) => {
          return (
            <li key={brand._id}>
              <img src={brand.logo} className={css.logo} alt="Brand" />
            </li>
          );
        })}
      </ul>
    </section>
  );
};

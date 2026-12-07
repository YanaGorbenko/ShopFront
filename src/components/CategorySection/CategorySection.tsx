import { Link } from 'react-router';
import css from './CategorySection.module.css';

export const CategorySection = () => {
  return (
    <section className={css.section}>
      <div className={css.categoryBox}>
        <h2 className={css.title}>BROWSE BY DRESS STYLE</h2>
        <div className={`${css.row} ${css.first}`}>
          <Link to="/casual" className={`${css.casual} ${css.item}`}>
            Casual
          </Link>
          <Link to="/formal" className={`${css.formal} ${css.item}`}>
            Formal
          </Link>
        </div>
        <div className={css.row}>
          <Link to="/party" className={`${css.party} ${css.item}`}>
            Party
          </Link>
          <Link to="/gym" className={`${css.gym} ${css.item}`}>
            Gym
          </Link>
        </div>
      </div>
    </section>
  );
};

import { useNavigate } from 'react-router';
import { isHomeLoading, useProductStore } from '../../store/productsStore';
import type { Product } from '../../types/product';
import { ProductItem } from '../ProductItem/ProductItem';
import css from './NewArrivalsSection.module.css';

interface Props {
  text: string;
  products: Product[];
  path: string;
}

export const NewArrivalsSection = ({ text, products, path }: Props) => {
  const navigate = useNavigate();
  const isLoading = useProductStore(isHomeLoading);

  const isNewArrivals = text === 'NEW ARRIVALS';

  return (
    <section
      className={`${css.newSection} ${isNewArrivals ? css.newArrivals : css.top}`}
    >
      <div className={css.newBox}>
        <h2 className={css.title}>{text}</h2>
        {isLoading && <p>Загрузка...</p>}
        {!isLoading && products.length > 0 && (
          <ul className={css.productList}>
            {products.map(product => (
              <li key={product._id}>
                <ProductItem product={product} />
              </li>
            ))}
          </ul>
        )}
        <button className={css.viewBtn} onClick={() => navigate(`/${path}`)}>
          View All
        </button>
      </div>
    </section>
  );
};

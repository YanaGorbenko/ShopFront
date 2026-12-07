import type { Product } from '../../types/product';
import { Rating } from '../Rating/Rating';
import css from './ProductItem.module.css'; // Не забудь стили

// 👇 Правильно типизируем пропсы
interface Props {
  product: Product;
}

export const ProductItem = ({ product }: Props) => {
  // 👇 Считаем скидку, если есть старая цена
  const discountPercent = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <div className={css.card}>
      <img src={product.mainImage} className={css.photo} alt={product.title} />

      <div className={css.textBox}>
        <h3 className={css.productTitle}>{product.title}</h3>

        <Rating rating={product.rating} />

        <div className={css.priceContainer}>
          <p className={css.price}>${product.price}</p>
          {product.oldPrice && (
            <>
              <p className={css.oldPrice}>
                <del>${product.oldPrice}</del>
              </p>
              <span className={css.discount}>-{discountPercent}%</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

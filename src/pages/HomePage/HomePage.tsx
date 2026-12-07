import { CategorySection } from '../../components/CategorySection/CategorySection.tsx';
import { HeroSection } from '../../components/HeroSection/HeroSection.tsx';
import { LogosSection } from '../../components/LogosSection/LogosSection.tsx';
import { NewArrivalsSection } from '../../components/NewArrivalsSection/NewArrivalsSection.tsx';
import { ReviewsSection } from '../../components/ReviewsSection/ReviewsSection.tsx';
import {
  homeNewArrivals,
  homeTop,
  useProductStore,
} from '../../store/productsStore.tsx';

export const HomePage = () => {
  const newArrivals = useProductStore(homeNewArrivals);
  const isTop = useProductStore(homeTop);

  return (
    <div>
      <HeroSection />
      <LogosSection />
      <NewArrivalsSection
        text="NEW ARRIVALS"
        products={newArrivals}
        path="/newArrivals"
      />
      <NewArrivalsSection text="TOP SELLING" products={isTop} path="/top" />
      <CategorySection />
      <ReviewsSection />
    </div>
  );
};

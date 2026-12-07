import { Outlet } from 'react-router';
import css from './Layout.module.css';
import { AnnouncementBar } from '../AnnouncementBar/AnnouncementBar.tsx';
import { fetchBrands, useBrandsStore } from '../../store/brandsStore.tsx';
import { useEffect } from 'react';
import { fetchHomeData, useProductStore } from '../../store/productsStore.tsx';
import { fetchTopReviews, useReviewStore } from '../../store/reviewsStore.tsx';
import { Footer } from '../Footer/Footer.tsx';
import { Header } from '../Header/Header.tsx';

export const Layout = () => {
  const fetchAllBrands = useBrandsStore(fetchBrands);
  const fetchData = useProductStore(fetchHomeData);
  const fetchTopRev = useReviewStore(fetchTopReviews);

  useEffect(() => {
    fetchAllBrands();
    fetchData();
    fetchTopRev();
  });
  return (
    <div className={css.layout}>
      <AnnouncementBar />
      <header className={css.header}>
        <Header />
      </header>

      <main>
        <Outlet />
      </main>

      <footer className={css.footer}>
        <Footer />
      </footer>
    </div>
  );
};

import { Link } from 'react-router';
import css from './AnnouncementBar.module.css';
import spriteUrl from '../../assets/sprite.svg';
import { useState, useEffect } from 'react';

export const AnnouncementBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const isClosed = localStorage.getItem('announcementClosed');
    if (!isClosed) {
      setIsOpen(true);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('announcementClosed', 'true');
  };

  return (
    <div className={`${css.box} ${!isOpen ? css.closed : ''}`}>
      <div className={css.container}>
        <div>
          <p className={css.boxText}>
            Sign up and get 20% off to your first order.{' '}
            <Link to="/signup" className={css.boxLink}>
              Sign Up Now
            </Link>
          </p>
        </div>
        <button className={css.boxButton} onClick={handleClose}>
          <svg className={css.cross}>
            <use href={`${spriteUrl}#icon-cross`}></use>
          </svg>
        </button>
      </div>
    </div>
  );
};

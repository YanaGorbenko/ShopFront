import { Link } from 'react-router';
import css from './Footer.module.css';
import spriteUrl from '../../assets/sprite.svg';
import { SubscribeForm } from '../SubscribeForm/SubscribeForm';

export const Footer = () => {
  return (
    <div className={css.footer}>
      <div className={css.subscribeForm}>
        <SubscribeForm />
      </div>
      <div className={css.listBox}>
        <div className={css.about}>
          <Link to="/">
            <svg className={css.logo}>
              <use href={`${spriteUrl}#icon-SHOPCO`}></use>
            </svg>
          </Link>
          <p className={css.text}>
            We have clothes that suits your style and which you’re proud to
            wear. From women to men.
          </p>
          <ul className={css.socialList}>
            <li>
              <a href="https://twitter.com" className={css.socialLink}>
                <svg className={css.socialLogo}>
                  <use href={`${spriteUrl}#icon-twitter`}></use>
                </svg>
              </a>
            </li>
            <li>
              <a href="https://facebook.com" className={css.socialLink}>
                <svg className={css.socialLogo}>
                  <use href={`${spriteUrl}#icon-facebook`}></use>
                </svg>
              </a>
            </li>
            <li>
              <a href="https://instagram.com" className={css.socialLink}>
                <svg className={css.socialLogo}>
                  <use href={`${spriteUrl}#icon-instagram`}></use>
                </svg>
              </a>
            </li>
            <li>
              <a href="https://github.com" className={css.socialLink}>
                <svg className={css.socialLogo}>
                  <use href={`${spriteUrl}#icon-github`}></use>
                </svg>
              </a>
            </li>
          </ul>
        </div>
        <div className={css.linkList}>
          <h3 className={css.listTitle}>Company</h3>
          <ul className={css.list}>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                About
              </Link>
            </li>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                Features
              </Link>
            </li>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                Works
              </Link>
            </li>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                Career
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className={css.listTitle}>Help</h3>
          <ul className={css.list}>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                Customer Support{' '}
              </Link>
            </li>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                Delivery Details
              </Link>
            </li>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                {' '}
                Terms & Conditions
              </Link>
            </li>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                {' '}
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className={css.listTitle}>FAQ</h3>
          <ul className={css.list}>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                {' '}
                Account{' '}
              </Link>
            </li>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                {' '}
                Manage Deliveries
              </Link>
            </li>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                {' '}
                Orders
              </Link>
            </li>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                {' '}
                Payments
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className={css.listTitle}>Resources</h3>
          <ul className={css.list}>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                Free eBooks{' '}
              </Link>
            </li>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                {' '}
                Development Tutorial
              </Link>
            </li>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                {' '}
                How to - Blog
              </Link>
            </li>
            <li className={css.linkItem}>
              <Link to="/" className={css.link}>
                {' '}
                Youtube Playlist
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={css.footerBottom}>
        <p className={css.copyright}>
          Shop.co © 2000-2023, All Rights Reserved
        </p>

        <ul className={css.paymentsList}>
          <li>
            <a href="https://twitter.com" className={css.payLink}>
              <svg className={css.payments}>
                <use href={`${spriteUrl}#icon-visa`}></use>
              </svg>
            </a>
          </li>
          <li>
            <a href="https://facebook.com" className={css.payLink}>
              <svg className={css.payments}>
                <use href={`${spriteUrl}#icon-mastercard`}></use>
              </svg>
            </a>
          </li>
          <li>
            <a href="https://instagram.com" className={css.payLink}>
              <svg className={css.payments}>
                <use href={`${spriteUrl}#icon-paypal`}></use>
              </svg>
            </a>
          </li>
          <li>
            <a href="https://github.com" className={css.payLink}>
              <svg className={css.payments}>
                <use href={`${spriteUrl}#icon-applePay`}></use>
              </svg>
            </a>
          </li>
          <li>
            <a href="https://twitter.com" className={css.payLink}>
              <svg className={css.payments}>
                <use href={`${spriteUrl}#icon-googlePay`}></use>
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

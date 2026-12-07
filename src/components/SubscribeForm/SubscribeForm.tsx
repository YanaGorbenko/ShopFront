import spriteUrl from '../../assets/sprite.svg';
import css from './SubscribeForm.module.css';

export const SubscribeForm = () => {
  return (
    <div className={css.formBox}>
      <h3 className={css.title}>STAY UPTO DATE ABOUT OUR LATEST OFFERS</h3>
      <form className={css.form}>
        <div className={css.inputWrapper}>
          <svg width="24" height="24" className={css.message}>
            <use href={`${spriteUrl}#icon-message`}></use>
          </svg>
          <input
            type="email"
            placeholder="Enter your email address"
            className={css.emailInput}
          />
        </div>
        <button className={css.button}>Subscribe to Newsletter</button>
      </form>
    </div>
  );
};

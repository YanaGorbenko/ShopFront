import searchIcon from '../../assets/sprite.svg';
import css from './SearchBar.module.css';
export const SearchBar = () => {
  return (
    <div className={css.searchBox}>
      <svg width="24" height="24" fill="#999" style={{ marginRight: '8px' }}>
        <use href={`${searchIcon}#icon-search`}></use>
      </svg>
      <input
        type="text"
        placeholder="Search for products..."
        style={{
          border: 'none',
          background: 'transparent',
          outline: 'none',
          width: '100%',
        }}
        className={css.searchInput}
      />
    </div>
  );
};

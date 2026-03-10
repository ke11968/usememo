import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../contexts/UserContext';
import { FavoritesContext } from '../contexts/FavoritesContext';

const Header = () => {
  const { search, setSearch } = useContext(UserContext);
  const { favorites } = useContext(FavoritesContext);

  return (
    <header className="header">
      <div className="header__left">
        <h1 className="header__title">User Catalog</h1>
      </div>
      <div className="header__center">
        <input
          className="search"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="header__right">
        <Link to="/" className="header__link">Home</Link>
        <Link to="/favorites" className="header__link">Favorites ({favorites.length})</Link>
      </div>
    </header>
  );
};

export default Header;

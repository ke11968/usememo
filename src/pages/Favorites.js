import React, { useContext } from 'react';
import { FavoritesContext } from '../contexts/FavoritesContext';
import UserCard from '../components/UserCard';

const Favorites = () => {
  const { favorites } = useContext(FavoritesContext);

  return (
    <section className="page">
      <h2>Favorites</h2>
      {favorites.length === 0 ? (
        <p>No favorites added yet.</p>
      ) : (
        <div className="grid">
          {favorites.map((user) => (
            <UserCard user={user} key={user.id} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Favorites;

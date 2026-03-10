import React, { useContext } from 'react';
import { FavoritesContext } from '../contexts/FavoritesContext';

const UserCard = ({ user }) => {
  const { favorites, addFavorite, removeFavorite } = useContext(FavoritesContext);
  const isFav = favorites.some((u) => u.id === user.id);

  return (
    <article className="user-card" key={user.id}>
      <img className="user-card__img" src={user.image} alt={`${user.firstName} ${user.lastName}`} />
      <div className="user-card__body">
        <h3 className="user-card__name">{user.firstName} {user.lastName}</h3>
        <p className="user-card__field"><strong>Age:</strong> {user.age}</p>
        <p className="user-card__field"><strong>Email:</strong> {user.email}</p>
        <p className="user-card__field"><strong>Phone:</strong> {user.phone}</p>
        <p className="user-card__field"><strong>Username:</strong> {user.username}</p>
        <div className="user-card__actions">
          {isFav ? (
            <button className="btn btn--danger" onClick={() => removeFavorite(user.id)}>Remove</button>
          ) : (
            <button className="btn" onClick={() => addFavorite(user)}>Add to favorites</button>
          )}
        </div>
      </div>
    </article>
  );
};

export default UserCard;

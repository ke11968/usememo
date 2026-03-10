import React, { useContext, useState, useMemo } from 'react';
import { UserContext } from '../contexts/UserContext';
import UserCard from '../components/UserCard';

const Home = () => {
  const { users, loading, error } = useContext(UserContext);
  const [maxAge, setMaxAge] = useState('');

  const filtered = useMemo(() => {
    const age = Number(maxAge);
    if (!maxAge) return users;
    return users.filter((u) => typeof u.age === 'number' && u.age <= age);
  }, [users, maxAge]);

  return (
    <section className="page">
      <div className="controls">
        <label className="controls__label">Max age:
          <input
            className="controls__input"
            placeholder="e.g. 30"
            value={maxAge}
            onChange={(e) => setMaxAge(e.target.value)}
          />
        </label>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="grid">
        {filtered.length === 0 && !loading ? (
          <p>Пользователи не найдены</p>
        ) : (
          filtered.map((user) => <UserCard user={user} key={user.id} />)
        )}
      </div>
    </section>
  );
};

export default Home;

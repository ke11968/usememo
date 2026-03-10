import React, { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = search.trim()
          ? `https://dummyjson.com/users/search?q=${encodeURIComponent(search)}`
          : 'https://dummyjson.com/users';
        const res = await fetch(url);
        const data = await res.json();
        if (!active) return;
        // API returns { users: [...] } for /users and { users: [...] } for search
        setUsers(data.users || []);
      } catch (err) {
        if (!active) return;
        setError(err.message || 'Fetch error');
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchUsers();
    return () => {
      active = false;
    };
  }, [search]);

  return (
    <UserContext.Provider value={{ users, setUsers, search, setSearch, loading, error }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;

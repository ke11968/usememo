import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import Header from './components/Header';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <FavoritesProvider>
          <Header />
          <main className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/favorites" element={<Favorites />} />
            </Routes>
          </main>
        </FavoritesProvider>
      </UserProvider>
    </BrowserRouter>
  );
}

export default App;

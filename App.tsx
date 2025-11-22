import React, { useState, useEffect, Suspense, lazy } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import { Page, FavoriteItem } from './types';
import { useTranslation } from './services/i18n';

// Lazy load page components for faster initial load
const Home = lazy(() => import('./components/Home'));
const Learning = lazy(() => import('./components/Learning'));
const Classification = lazy(() => import('./components/Classification'));
const Verifier = lazy(() => import('./components/Verifier'));
const Library = lazy(() => import('./components/Library'));
const Request = lazy(() => import('./components/Request'));
const Contact = lazy(() => import('./components/About'));
const Search = lazy(() => import('./components/Search'));
const Auth = lazy(() => import('./components/Auth'));
const Favorites = lazy(() => import('./components/Favorites'));
const More = lazy(() => import('./components/More'));


const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const { t } = useTranslation();

  useEffect(() => {
    const loggedInUser = localStorage.getItem('currentUser');
    if (loggedInUser) {
      setCurrentUser(loggedInUser);
      loadFavorites(loggedInUser);
    }
  }, []);

  const loadFavorites = (user: string) => {
    const userFavorites = localStorage.getItem(`favorites_${user}`);
    if (userFavorites) {
      setFavorites(JSON.parse(userFavorites));
    } else {
      setFavorites([]);
    }
  };

  const handleLoginSuccess = (email: string) => {
    localStorage.setItem('currentUser', email);
    setCurrentUser(email);
    loadFavorites(email);
    setCurrentPage(Page.Home);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setFavorites([]);
    setCurrentPage(Page.Home);
  };

  const handleAddToFavorites = (item: Omit<FavoriteItem, 'id' | 'savedAt'>) => {
    if (!currentUser) return;
    const newFavorite: FavoriteItem = {
      ...item,
      id: new Date().toISOString(),
      savedAt: new Date().toISOString(),
    };
    const updatedFavorites = [...favorites, newFavorite];
    setFavorites(updatedFavorites);
    localStorage.setItem(`favorites_${currentUser}`, JSON.stringify(updatedFavorites));
    alert(t('alert_added_to_favorites'));
  };

  const handleRemoveFavorite = (id: string) => {
    if (!currentUser) return;
    const updatedFavorites = favorites.filter(fav => fav.id !== id);
    setFavorites(updatedFavorites);
    localStorage.setItem(`favorites_${currentUser}`, JSON.stringify(updatedFavorites));
  };
  
  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <Home setCurrentPage={setCurrentPage} currentUser={currentUser} />;
      case Page.Learning:
        return <Learning />;
      case Page.Classification:
        return <Classification />;
      case Page.Verifier:
        return <Verifier currentUser={currentUser} onAddToFavorites={handleAddToFavorites} />;
      case Page.Search:
        return <Search currentUser={currentUser} onAddToFavorites={handleAddToFavorites} />;
      case Page.Library:
        return <Library />;
      case Page.Request:
        return <Request />;
      case Page.More:
        return <More />;
      case Page.Contact:
        return <Contact />;
      case Page.Login:
        return <Auth onAuthSuccess={handleLoginSuccess} setCurrentPage={setCurrentPage} />;
      case Page.Favorites:
        return <Favorites favorites={favorites} onRemoveFavorite={handleRemoveFavorite} />;
      default:
        return <Home setCurrentPage={setCurrentPage} currentUser={currentUser} />;
    }
  };

  const loadingSpinner = (
    <div className="flex justify-center items-center h-96">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-teal-500"></div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-transparent">
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Suspense fallback={loadingSpinner}>
          {renderPage()}
        </Suspense>
      </main>
      <Footer setCurrentPage={setCurrentPage} />
      <ScrollToTopButton />
    </div>
  );
};

export default App;
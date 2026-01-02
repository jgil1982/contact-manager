import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { initializeApp } from './utils/initializer';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactDetailPage from './pages/ContactDetailPage';
import NotFoundPage from './pages/NotFoundPage';


export default function App() {
  // Estado para controlar si la app está inicializando
  const [isInitializing, setIsInitializing] = useState(true);

  // useEffect se ejecuta al montar el componente
  useEffect(() => {
    async function startApp() {
      const result = await initializeApp(5000);
      setIsInitializing(result);
    }
    startApp();
  }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      {isInitializing && <SplashScreen isLoading={isInitializing} />}
      {!isInitializing && (
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact/:id" element={<ContactDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            {/* opcional para la rúbrica (404) */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </>
      )}
    </div>
  );
}

















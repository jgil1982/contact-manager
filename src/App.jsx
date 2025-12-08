import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactDetailPage from './pages/ContactDetailPage';
import NotFoundPage from './pages/NotFoundPage';


export default function App() {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact/:id" element={<ContactDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        {/* opcional para la rúbrica (404) */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

















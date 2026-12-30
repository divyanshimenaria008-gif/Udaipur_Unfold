import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import UdaipurPage from './pages/UdaipurPage';
import LandmarkDetailPage from './pages/LandmarkDetailPage';
import HiddenGemsPage from './pages/HiddenGemsPage';
import CafesPage from './pages/CafesPage';
import FoodPage from './pages/FoodPage';
import ExperiencesPage from './pages/ExperiencesPage';
import MapPage from './pages/MapPage';
import PlannerPage from './pages/PlannerPage';

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh(true);
    }, 80);
    return () => window.clearTimeout(id);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTopOnRoute />
      <ScrollProgress />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/udaipur" element={<UdaipurPage />} />
        <Route path="/landmarks" element={<Navigate to="/udaipur" replace />} />
        <Route path="/royal" element={<Navigate to="/udaipur" replace />} />
        <Route path="/landmarks/:slug" element={<LandmarkDetailPage />} />
        <Route path="/hidden-gems" element={<HiddenGemsPage />} />
        <Route path="/cafes" element={<CafesPage />} />
        <Route path="/food" element={<FoodPage />} />
        <Route path="/experiences" element={<ExperiencesPage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/planner" element={<PlannerPage />} />
        <Route path="/explore" element={<Navigate to="/udaipur" replace />} />
        <Route path="/stories" element={<Navigate to="/experiences" replace />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import CertificateGallery from './pages/certificate-gallery';
import DailyVerseReading from './pages/daily-verse-reading';
import ProgressTracking from './pages/progress-tracking';
import Dashboard from './pages/dashboard';
import BibleWritingSession from './pages/bible-writing-session';
import UserAuthentication from './pages/user-authentication';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<BibleWritingSession />} />
        <Route path="/certificate-gallery" element={<CertificateGallery />} />
        <Route path="/daily-verse-reading" element={<DailyVerseReading />} />
        <Route path="/progress-tracking" element={<ProgressTracking />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/bible-writing-session" element={<BibleWritingSession />} />
        <Route path="/user-authentication" element={<UserAuthentication />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;

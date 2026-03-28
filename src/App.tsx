/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';

// Layouts
import MainLayout from './layouts/MainLayout';

// Pages
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';

// Auth
import ProtectedRoute from './components/auth/ProtectedRoute';

// Lazy loaded practice pages
const NounsPractice = React.lazy(() => import('./pages/practice/NounsPractice'));
const VerbsPractice = React.lazy(() => import('./pages/practice/VerbsPractice'));
const ArticlesPractice = React.lazy(() => import('./pages/practice/ArticlesPractice'));
const AdjectivesPractice = React.lazy(() => import('./pages/practice/AdjectivesPractice'));
const PrepositionsPractice = React.lazy(() => import('./pages/practice/PrepositionsPractice'));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="w-12 h-12 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <AnimatePresence mode="wait">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              
              {/* Practice Routes */}
              <Route 
                path="/practice/nouns" 
                element={
                  <Suspense fallback={<LoadingFallback />}>
                    <NounsPractice />
                  </Suspense>
                } 
              />
              <Route 
                path="/practice/verbs" 
                element={
                  <Suspense fallback={<LoadingFallback />}>
                    <VerbsPractice />
                  </Suspense>
                } 
              />
              <Route 
                path="/practice/articles" 
                element={
                  <Suspense fallback={<LoadingFallback />}>
                    <ArticlesPractice />
                  </Suspense>
                } 
              />
              <Route 
                path="/practice/adjectives" 
                element={
                  <Suspense fallback={<LoadingFallback />}>
                    <AdjectivesPractice />
                  </Suspense>
                } 
              />
              <Route 
                path="/practice/prepositions" 
                element={
                  <Suspense fallback={<LoadingFallback />}>
                    <PrepositionsPractice />
                  </Suspense>
                } 
              />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </Router>
  );
};

export default App;
// ← REFACTORED 2026

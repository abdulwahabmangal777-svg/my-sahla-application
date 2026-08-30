import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Layout from './components/Layout';
import Home from './pages/Home';

/**
 * Everything except the landing page is code-split, so a first-time visitor
 * downloads the marketing site rather than the whole operating system.
 */
const Businesses = lazy(() => import('./pages/Businesses'));
const Features = lazy(() => import('./pages/Features'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Solution = lazy(() => import('./pages/Solution'));
const Marketplace = lazy(() => import('./pages/Marketplace'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Help = lazy(() => import('./pages/Help'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Admin = lazy(() => import('./pages/Admin'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center bg-sand">
      <div className="flex flex-col items-center gap-3">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-accent" />
        <p className="text-xs text-muted">جارٍ التحميل…</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/businesses" element={<Businesses />} />
            <Route path="/features" element={<Features />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/solutions/:slug" element={<Solution />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/help" element={<Help />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          {/* Business-side operating system (tenant scope). */}
        <Route path="/dashboard" element={<Dashboard />} />
        {/* Platform-side console (staff scope) — deliberately outside the
            marketing Layout and the business Dashboard shell. */}
        <Route path="/admin" element={<Admin />} />
        </Routes>
      </Suspense>
      <Analytics />
    </BrowserRouter>
  );
}

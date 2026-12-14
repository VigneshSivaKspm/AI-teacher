import { lazy, Suspense, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { BottomNav } from './components/common/BottomNav';
import { OnboardingModal } from './components/common/OnboardingModal';
import { ToastHost } from './components/common/ToastHost';
import { SkeletonCard } from './components/common/SkeletonCard';
import { BRAND } from './utils/brand';

const Home = lazy(() => import('./pages/Home'));
const Teacher = lazy(() => import('./pages/Teacher'));
const Classroom = lazy(() => import('./pages/Classroom'));
const Test = lazy(() => import('./pages/Test'));
const Results = lazy(() => import('./pages/Results'));
const Progress = lazy(() => import('./pages/Progress'));
const Companion = lazy(() => import('./pages/Companion'));
const SavedLessons = lazy(() => import('./pages/SavedLessons'));
const Profile = lazy(() => import('./pages/Profile'));

const PAGE_TITLES = {
  '/': `Home | ${BRAND.appName}`,
  '/teacher': `AI Teacher | ${BRAND.appName}`,
  '/classroom': `Interactive Classroom | ${BRAND.appName}`,
  '/test': `Practice Test | ${BRAND.appName}`,
  '/results': `Test Results | ${BRAND.appName}`,
  '/progress': `Learning Progress | ${BRAND.appName}`,
  '/companion': `AI Companion | ${BRAND.appName}`,
  '/saved': `Saved Lessons & Notes | ${BRAND.appName}`,
  '/profile': `Profile & Settings | ${BRAND.appName}`
};

function AppShell() {
  const { profile } = useApp();
  const location = useLocation();
  const [showOnboarding, setShowOnboarding] = useState(() => !profile.onboarded);

  useEffect(() => {
    setShowOnboarding(!profile.onboarded);
  }, [profile.onboarded]);

  useEffect(() => {
    const matchedKey =
      Object.keys(PAGE_TITLES).find((k) => k !== '/' && location.pathname.startsWith(k)) || '/';
    document.title = PAGE_TITLES[matchedKey] || BRAND.appName;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="min-h-dvh bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex justify-center">
      <div className="w-full max-w-lg min-h-dvh flex flex-col bg-slate-50 dark:bg-slate-950 sm:border-x sm:border-slate-200/70 sm:dark:border-slate-800/70">
        <ToastHost />

        <main id="main-content" className="flex-1 px-3.5 pt-safe pb-nav-safe">
          <ErrorBoundary>
            <Suspense
              fallback={
                <div className="space-y-3 pt-2">
                  <SkeletonCard lines={4} />
                  <SkeletonCard lines={3} />
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/teacher" element={<Teacher />} />
                <Route path="/classroom" element={<Classroom />} />
                <Route path="/classroom/:lessonId" element={<Classroom />} />
                <Route path="/test" element={<Test />} />
                <Route path="/test/:lessonId" element={<Test />} />
                <Route path="/results/:resultId" element={<Results />} />
                <Route path="/progress" element={<Progress />} />
                <Route path="/companion" element={<Companion />} />
                <Route path="/saved" element={<SavedLessons />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>

        <BottomNav />

        {showOnboarding && <OnboardingModal onComplete={() => setShowOnboarding(false)} />}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

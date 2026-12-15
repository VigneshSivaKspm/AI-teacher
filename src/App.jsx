import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { BottomNav } from './components/common/BottomNav';
import { AppHeader } from './components/layout/AppHeader';
import { AppDrawer } from './components/layout/AppDrawer';
import { HeaderSlotContext } from './components/layout/HeaderSlot';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';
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
const Lessons = lazy(() => import('./pages/Lessons'));
const Board = lazy(() => import('./pages/Board'));

const PAGE_TITLES = {
  '/': `Home | ${BRAND.appName}`,
  '/teacher': `AI Teacher | ${BRAND.appName}`,
  '/classroom': `Interactive Classroom | ${BRAND.appName}`,
  '/board': `Guided Lesson | ${BRAND.appName}`,
  '/test': `Practice Test | ${BRAND.appName}`,
  '/results': `Test Results | ${BRAND.appName}`,
  '/lessons': `Lessons | ${BRAND.appName}`,
  '/progress': `Learning Progress | ${BRAND.appName}`,
  '/companion': `AI Companion | ${BRAND.appName}`,
  '/saved': `Saved Lessons & Notes | ${BRAND.appName}`,
  '/profile': `Profile & Settings | ${BRAND.appName}`
};

function AppShell() {
  const { profile } = useApp();
  const location = useLocation();
  const [showOnboarding, setShowOnboarding] = useState(() => !profile.onboarded);

  const [menuOpen, setMenuOpen] = useState(false);
  const [headerSlot, setHeaderSlot] = useState(null);
  const mainRef = useRef(null);

  useEffect(() => {
    setShowOnboarding(!profile.onboarded);
  }, [profile.onboarded]);

  useEffect(() => {
    const matchedKey =
      Object.keys(PAGE_TITLES).find((k) => k !== '/' && location.pathname.startsWith(k)) || '/';
    document.title = PAGE_TITLES[matchedKey] || BRAND.appName;
    mainRef.current?.scrollTo({ top: 0, behavior: 'instant' });
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="h-dvh overflow-hidden bg-slate-50 text-slate-900 flex justify-center">
      <div className="w-full max-w-lg h-full min-h-0 flex flex-col bg-slate-50 sm:border-x sm:border-slate-200/70">
        <ToastHost />
        <AppHeader onOpenMenu={() => setMenuOpen(true)} actionsRef={setHeaderSlot} />
        <OfflineIndicator />

        {/* Tab screens fill this area exactly; long detail pages scroll inside it */}
        <main ref={mainRef} id="main-content" className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3.5">
          <HeaderSlotContext.Provider value={headerSlot}>
          <ErrorBoundary>
            <Suspense
              fallback={
                <div className="space-y-3">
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
                <Route path="/board/:lessonId" element={<Board />} />
                <Route path="/test" element={<Test />} />
                <Route path="/test/:lessonId" element={<Test />} />
                <Route path="/results/:resultId" element={<Results />} />
                <Route path="/progress" element={<Progress />} />
                <Route path="/companion" element={<Companion />} />
                <Route path="/saved" element={<SavedLessons />} />
                <Route path="/lessons" element={<Lessons />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
          </HeaderSlotContext.Provider>
        </main>

        <BottomNav />
        <AppDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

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

import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HighlightsStrip } from './components/HighlightsStrip';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { StatsPortalSection } from './components/StatsPortalSection';
import { CareerSection } from './components/CareerSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdminLoginPage } from './components/admin/AdminLoginPage';
import { AdminDashboardPage } from './components/admin/AdminDashboardPage';
import { PortfolioProvider } from './context/PortfolioContext';
import { authService } from './services/authService';
import type { AdminUser, ProjectItem } from './types/portfolio';

type AppRoute = 'home' | 'admin-login' | 'admin-dashboard';

function resolveRouteFromLocation(): AppRoute {
  const hash = window.location.hash;
  const pathname = window.location.pathname;

  if (hash === '#/admin/login' || pathname === '/admin/login') {
    return 'admin-login';
  }
  if (hash === '#/admin' || hash.startsWith('#/admin/') || pathname === '/admin') {
    return 'admin-dashboard';
  }
  return 'home';
}

function PortfolioApp() {
  const [route, setRoute] = useState<AppRoute>(() => resolveRouteFromLocation());
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() =>
    authService.getCurrentUser(),
  );
  const [authReady, setAuthReady] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const unsubscribe = authService.subscribeAuthState((user) => {
      setAdminUser(user);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(resolveRouteFromLocation());
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const navigateTo = useCallback((nextRoute: AppRoute) => {
    if (nextRoute === 'admin-login') {
      window.location.hash = '#/admin/login';
    } else if (nextRoute === 'admin-dashboard') {
      window.location.hash = '#/admin';
    } else {
      if (window.location.pathname.startsWith('/admin')) {
        window.history.replaceState(null, '', '/');
      }
      window.location.hash = '';
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setRoute(nextRoute);
  }, []);

  const handleOpenAdmin = useCallback(() => {
    const current = adminUser ?? authService.getCurrentUser();
    setAdminUser(current);
    navigateTo(current ? 'admin-dashboard' : 'admin-login');
  }, [adminUser, navigateTo]);

  const handleLoginSuccess = useCallback(
    (user: AdminUser) => {
      setAdminUser(user);
      navigateTo('admin-dashboard');
    },
    [navigateTo],
  );

  const handleLogout = useCallback(async () => {
    await authService.logout();
    setAdminUser(null);
    navigateTo('admin-login');
  }, [navigateTo]);

  if (route === 'admin-dashboard' && !authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-kl-navy text-white">
        <div className="text-center">
          <div className="font-display text-xl font-extrabold tracking-widest uppercase">
            VERIFYING ADMIN SESSION...
          </div>
          <p className="mt-2 font-mono-num text-xs text-white/60">
            Firebase 인증 상태를 확인하고 있습니다.
          </p>
        </div>
      </div>
    );
  }

  if (route === 'admin-login' || (route === 'admin-dashboard' && !adminUser)) {
    return (
      <AdminLoginPage
        onLoginSuccess={handleLoginSuccess}
        onBackToSite={() => navigateTo('home')}
      />
    );
  }

  if (route === 'admin-dashboard' && adminUser) {
    return (
      <AdminDashboardPage
        user={adminUser}
        onLogout={handleLogout}
        onBackToSite={() => navigateTo('home')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-kl-ink">
      <Navbar />
      <main id="main-content">
        <HeroSection onSelectProject={setSelectedProject} />
        <HighlightsStrip />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <StatsPortalSection />
        <CareerSection />
        <ContactSection />
      </main>
      <Footer onOpenAdmin={handleOpenAdmin} />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export function App() {
  return (
    <PortfolioProvider>
      <PortfolioApp />
    </PortfolioProvider>
  );
}

export default App;

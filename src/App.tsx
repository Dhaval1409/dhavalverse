import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { ArrowLeft } from 'lucide-react';
import { auth } from './firebase';
import { DEFAULT_PROJECTS, type ProjectItem } from './data/portfolioData';
import { fetchProjectsFromFirestore } from './services/portfolioService';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeDivider } from './components/MarqueeDivider';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { AboutResumeSection } from './components/AboutResumeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { AdminDashboardModal } from './components/AdminDashboardModal';

function getProjectIdFromLocation(): string | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/^\/projects?\/([^/]+)\/?$/i);
  return match ? decodeURIComponent(match[1]) : null;
}

function PortfolioApp() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [routeProjectId, setRouteProjectId] = useState<string | null>(() => getProjectIdFromLocation());
  const [adminOpen, setAdminOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('admin') === '1';
  });

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [firestoreProjects, setFirestoreProjects] = useState<ProjectItem[]>([]);
  const [projectsLoaded, setProjectsLoaded] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRouteProjectId(getProjectIdFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const loadProjects = useCallback(async () => {
    try {
      const items = await fetchProjectsFromFirestore();
      setFirestoreProjects(items);
    } catch (error) {
      console.error('Unable to load Firestore projects, using starter defaults:', error);
    } finally {
      setProjectsLoaded(true);
    }
  }, []);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        setAdminOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const usingDefaultProjects = projectsLoaded ? firestoreProjects.length === 0 : true;
  const activeProjects = firestoreProjects.length > 0 ? firestoreProjects : DEFAULT_PROJECTS;
  const featuredProject = activeProjects.find((p) => p.featured) ?? activeProjects[0] ?? DEFAULT_PROJECTS[0];

  const activeRouteProject = routeProjectId
    ? activeProjects.find((p) => p.id === routeProjectId) ?? null
    : null;

  const navigateToProject = (project: ProjectItem) => {
    const targetPath = `/project/${encodeURIComponent(project.id)}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRouteProjectId(project.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHomeSection = (sectionHash = '#top') => {
    const wasOnProjectRoute = routeProjectId !== null;
    if (wasOnProjectRoute) {
      window.history.pushState({}, '', '/');
      setRouteProjectId(null);
    }
    requestAnimationFrame(() => {
      const cleanId = sectionHash.replace(/^#/, '');
      if (!cleanId || cleanId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(cleanId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141824]">
      <Navbar onNavigateSection={navigateHomeSection} />

      <main>
        {routeProjectId ? (
          activeRouteProject ? (
            <ProjectDetailPage
              project={activeRouteProject}
              otherProjects={activeProjects.filter((p) => p.id !== activeRouteProject.id)}
              onBackToPortfolio={() => navigateHomeSection('#projects')}
              onSelectProject={navigateToProject}
              onContactAboutProject={() => navigateHomeSection('#contact')}
            />
          ) : (
            <section className="mx-auto max-w-[1200px] px-4 py-24 text-center sm:px-6">
              <div className="studio-card mx-auto max-w-lg rounded-3xl p-8">
                <p className="text-xs font-semibold tracking-wider text-[#2348D6] uppercase">Project Not Found</p>
                <h1 className="mt-2 font-display text-3xl font-extrabold text-[#141824]">
                  This project link could not be found.
                </h1>
                <p className="mt-3 text-sm text-[#52586A]">
                  It may have been renamed or removed from the portfolio.
                </p>
                <button
                  type="button"
                  onClick={() => navigateHomeSection('#projects')}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2348D6] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#1B39B0]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to All Projects
                </button>
              </div>
            </section>
          )
        ) : (
          <>
            <HeroSection
              featuredProject={featuredProject}
              onOpenResume={() => setResumeModalOpen(true)}
              onInspectProject={navigateToProject}
            />
            <MarqueeDivider />
            <ProjectsSection
              projects={activeProjects}
              onSelectProject={navigateToProject}
            />
            <TechStackSection />
            <AboutResumeSection onOpenResume={() => setResumeModalOpen(true)} />
            <ContactSection />
          </>
        )}
      </main>

      <Footer onOpenAdmin={() => setAdminOpen(true)} onNavigateSection={navigateHomeSection} />

      <ResumeModal open={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
      <AdminDashboardModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        user={user}
        authReady={authReady}
        projects={activeProjects}
        usingDefaultProjects={usingDefaultProjects}
        onProjectsChanged={loadProjects}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PortfolioApp />
    </ErrorBoundary>
  );
}

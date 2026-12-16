import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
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
import { ProjectModal } from './components/ProjectModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';

function PortfolioApp() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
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

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141824]">
      <Navbar />

      <main>
        <HeroSection
          featuredProject={featuredProject}
          onOpenResume={() => setResumeModalOpen(true)}
          onInspectProject={(project) => setSelectedProject(project)}
        />
        <MarqueeDivider />
        <ProjectsSection
          projects={activeProjects}
          onSelectProject={(project) => setSelectedProject(project)}
        />
        <TechStackSection />
        <AboutResumeSection onOpenResume={() => setResumeModalOpen(true)} />
        <ContactSection />
      </main>

      <Footer onOpenAdmin={() => setAdminOpen(true)} />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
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

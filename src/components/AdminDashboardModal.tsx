import { useEffect, useState, type FormEvent } from 'react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowUp,
  Check,
  Database,
  ExternalLink,
  FolderKanban,
  ImagePlus,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { auth, googleProvider, isOwnerUser } from '../firebase';
import {
  DEFAULT_PROJECTS,
  WORKSPACE_ASSET_PRESETS,
  type CraftCategory,
  type ProjectItem,
} from '../data/portfolioData';
import {
  createOrUpdateProject,
  deleteInquiryFromAdmin,
  deleteProjectFromFirestore,
  fetchInquiriesForAdmin,
  isValidImageSrc,
  reorderProjectsInFirestore,
  seedDefaultProjectsToFirestore,
  validateProjectInput,
  type ProjectPayloadInput,
  type SavedInquiryRecord,
} from '../services/portfolioService';
import { ResilientImage } from './ResilientImage';

interface AdminDashboardModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  authReady: boolean;
  projects: ProjectItem[];
  usingDefaultProjects: boolean;
  onProjectsChanged: () => Promise<void>;
}

type AdminTab = 'projects' | 'inquiries';

interface ProjectFormState {
  editingId?: string;
  title: string;
  subtitle: string;
  category: CraftCategory;
  year: string;
  featured: boolean;
  interactivePlayground: boolean;
  image: string;
  galleryImages: string[];
  summary: string;
  highlightsText: string;
  stackText: string;
  githubUrl: string;
  liveUrl: string;
}

const EMPTY_FORM: ProjectFormState = {
  title: '',
  subtitle: '',
  category: 'Functional',
  year: String(new Date().getFullYear()),
  featured: false,
  interactivePlayground: false,
  image: WORKSPACE_ASSET_PRESETS[0]?.url ?? '',
  galleryImages: [],
  summary: '',
  highlightsText: '',
  stackText: 'Next.js, TypeScript, Tailwind CSS',
  githubUrl: 'https://github.com/Dhaval1409',
  liveUrl: '',
};

function projectToForm(project: ProjectItem): ProjectFormState {
  return {
    editingId: project.id,
    title: project.title,
    subtitle: project.subtitle,
    category: project.category,
    year: project.year,
    featured: project.featured,
    interactivePlayground: project.interactivePlayground,
    image: project.image,
    galleryImages: [...project.galleryImages],
    summary: project.summary,
    highlightsText: project.highlights.join('\n'),
    stackText: project.stack.join(', '),
    githubUrl: project.githubUrl,
    liveUrl: project.liveUrl ?? '',
  };
}

export function AdminDashboardModal({
  open,
  onClose,
  user,
  authReady,
  projects,
  usingDefaultProjects,
  onProjectsChanged,
}: AdminDashboardModalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('projects');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Project editor state
  const [formState, setFormState] = useState<ProjectFormState | null>(null);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [savingProject, setSavingProject] = useState(false);
  const [seedingDefaults, setSeedingDefaults] = useState(false);
  const [projectStatus, setProjectStatus] = useState<string | null>(null);
  const [projectError, setProjectError] = useState<string | null>(null);
  const [confirmDeleteProjectId, setConfirmDeleteProjectId] = useState<string | null>(null);
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(null);
  const [reordering, setReordering] = useState(false);

  // Inquiries state
  const [inquiries, setInquiries] = useState<SavedInquiryRecord[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [inquiriesError, setInquiriesError] = useState<string | null>(null);
  const [confirmDeleteInquiryId, setConfirmDeleteInquiryId] = useState<string | null>(null);

  const ownerVerified = isOwnerUser(user);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const loadInquiries = async () => {
    if (!ownerVerified) return;
    setInquiriesLoading(true);
    setInquiriesError(null);
    try {
      const records = await fetchInquiriesForAdmin();
      setInquiries(records);
    } catch (err) {
      setInquiriesError(err instanceof Error ? err.message : 'Unable to load visitor inquiries.');
    } finally {
      setInquiriesLoading(false);
    }
  };

  useEffect(() => {
    if (open && ownerVerified && activeTab === 'inquiries') {
      void loadInquiries();
    }
  }, [open, ownerVerified, activeTab]);

  if (!open) return null;

  const handleSignIn = async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Google sign-in failed.';
      if (message.includes('popup-closed-by-user')) {
        setAuthError('Sign-in popup was closed before completing.');
      } else {
        setAuthError(message);
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    setFormState(null);
    await signOut(auth);
  };

  const missingDefaultProjects = DEFAULT_PROJECTS.filter(
    (def) => !projects.some((existing) => existing.id === def.id)
  );

  const handleSeedDefaults = async (
    itemsToImport: ProjectItem[] = DEFAULT_PROJECTS,
    startingOrder = 0
  ) => {
    if (!user || !ownerVerified || itemsToImport.length === 0) return;
    setSeedingDefaults(true);
    setProjectError(null);
    setProjectStatus(null);
    try {
      await seedDefaultProjectsToFirestore(itemsToImport, user.uid, startingOrder);
      await onProjectsChanged();
      setProjectStatus(
        itemsToImport.length === 1
          ? `"${itemsToImport[0].title}" synced to your database.`
          : 'Starter projects imported to your database. You can now edit or add images to any item.'
      );
    } catch (err) {
      setProjectError(err instanceof Error ? err.message : 'Failed to import starter projects.');
    } finally {
      setSeedingDefaults(false);
    }
  };

  const handleMoveProject = async (index: number, direction: -1 | 1) => {
    if (!user || !ownerVerified || reordering) return;
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= projects.length) return;

    const reordered = [...projects];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);

    setReordering(true);
    setProjectError(null);
    setProjectStatus(null);
    try {
      if (usingDefaultProjects) {
        await seedDefaultProjectsToFirestore(reordered, user.uid, 0);
      } else {
        await reorderProjectsInFirestore(reordered.map((item) => item.id));
      }
      await onProjectsChanged();
      setProjectStatus(`Moved "${moved.title}" ${direction === -1 ? 'up' : 'down'} to #${targetIndex + 1}.`);
    } catch (err) {
      setProjectError(err instanceof Error ? err.message : 'Unable to reorder projects.');
    } finally {
      setReordering(false);
    }
  };

  const handleAddGalleryUrl = (urlToAdd?: string) => {
    if (!formState) return;
    const candidate = (urlToAdd ?? newGalleryUrl).trim();
    if (!candidate) return;
    if (!isValidImageSrc(candidate)) {
      setProjectError('Gallery image must be a valid https:// URL or / local image path.');
      return;
    }
    if (formState.galleryImages.length >= 8) {
      setProjectError('You can attach up to 8 gallery images per project.');
      return;
    }
    if (formState.galleryImages.includes(candidate) || formState.image.trim() === candidate) {
      setProjectError('This image is already attached to the project.');
      return;
    }
    setProjectError(null);
    setFormState({
      ...formState,
      galleryImages: [...formState.galleryImages, candidate],
    });
    if (!urlToAdd) {
      setNewGalleryUrl('');
    }
  };

  const handlePromoteGalleryToMain = (index: number) => {
    if (!formState) return;
    const chosen = formState.galleryImages[index];
    if (!chosen) return;
    const previousMain = formState.image.trim();
    const remaining = formState.galleryImages.filter((_, idx) => idx !== index);
    if (previousMain && isValidImageSrc(previousMain) && !remaining.includes(previousMain)) {
      remaining.unshift(previousMain);
    }
    setFormState({
      ...formState,
      image: chosen,
      galleryImages: remaining.slice(0, 8),
    });
  };

  const handleRemoveGalleryAt = (index: number) => {
    if (!formState) return;
    setFormState({
      ...formState,
      galleryImages: formState.galleryImages.filter((_, idx) => idx !== index),
    });
  };

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!formState || !user || !ownerVerified) return;

    setProjectError(null);
    setProjectStatus(null);

    const payload: ProjectPayloadInput = {
      title: formState.title.trim(),
      subtitle: formState.subtitle.trim(),
      category: formState.category,
      year: formState.year.trim(),
      featured: formState.featured,
      interactivePlayground: formState.interactivePlayground,
      image: formState.image.trim(),
      galleryImages: formState.galleryImages,
      summary: formState.summary.trim(),
      highlights: formState.highlightsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      stack: formState.stackText
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      githubUrl: formState.githubUrl.trim(),
      liveUrl: formState.liveUrl.trim() || undefined,
    };

    const validationError = validateProjectInput(payload);
    if (validationError) {
      setProjectError(validationError);
      return;
    }

    setSavingProject(true);
    try {
      await createOrUpdateProject(payload, user.uid, formState.editingId);
      await onProjectsChanged();
      setProjectStatus(
        formState.editingId
          ? `"${payload.title}" updated successfully.`
          : `"${payload.title}" published to your portfolio.`
      );
      setFormState(null);
      setNewGalleryUrl('');
    } catch (err) {
      setProjectError(err instanceof Error ? err.message : 'Unable to save project.');
    } finally {
      setSavingProject(false);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    setDeletingProjectId(projectId);
    setProjectError(null);
    setProjectStatus(null);
    try {
      await deleteProjectFromFirestore(projectId);
      await onProjectsChanged();
      setConfirmDeleteProjectId(null);
      setProjectStatus('Project deleted from your portfolio.');
    } catch (err) {
      setProjectError(err instanceof Error ? err.message : 'Unable to delete project.');
    } finally {
      setDeletingProjectId(null);
    }
  };

  const handleDeleteInquiry = async (inquiryId: string) => {
    setInquiriesError(null);
    try {
      await deleteInquiryFromAdmin(inquiryId);
      setInquiries((prev) => prev.filter((item) => item.id !== inquiryId));
      setConfirmDeleteInquiryId(null);
    } catch (err) {
      setInquiriesError(err instanceof Error ? err.message : 'Failed to delete inquiry.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141824]/75 p-2.5 backdrop-blur-sm sm:p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-dashboard-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#DCDFE9] bg-[#FAF9F6] shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex flex-col gap-3 border-b border-[#E6E8F0] bg-white px-4 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2348D6] text-white">
                <Lock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 id="admin-dashboard-title" className="truncate font-display text-base font-extrabold text-[#141824] sm:text-lg">
                  Owner Admin Dashboard
                </h2>
                <p className="truncate text-xs text-[#646B7E]">
                  {ownerVerified && user?.email
                    ? `Signed in as ${user.email}`
                    : 'Private portfolio & gallery manager'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Admin Dashboard"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCDFE9] bg-white text-[#141824] transition-colors hover:border-[#2348D6] hover:text-[#2348D6] sm:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
            {ownerVerified && (
              <>
                <div className="inline-flex rounded-full border border-[#E0E3ED] bg-[#FAF9F6] p-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 ${
                      activeTab === 'projects'
                        ? 'bg-[#2348D6] text-white'
                        : 'text-[#52586A] hover:text-[#141824]'
                    }`}
                  >
                    <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
                    Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('inquiries')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 ${
                      activeTab === 'inquiries'
                        ? 'bg-[#2348D6] text-white'
                        : 'text-[#52586A] hover:text-[#141824]'
                    }`}
                  >
                    <Inbox className="h-3.5 w-3.5" aria-hidden="true" />
                    Inquiries
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDFE9] bg-white px-3.5 py-2 text-xs font-semibold text-[#141824] transition-colors hover:border-[#2348D6] hover:text-[#2348D6]"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign Out
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Admin Dashboard"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#DCDFE9] bg-white text-[#141824] transition-colors hover:border-[#2348D6] hover:text-[#2348D6] sm:inline-flex"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {/* Gate 1: Auth loading */}
          {!authReady && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-[#2348D6]" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium text-[#52586A]">Checking owner session…</p>
            </div>
          )}

          {/* Gate 2: Not signed in */}
          {authReady && !user && (
            <div className="mx-auto my-8 max-w-md rounded-3xl border border-[#DCDFE9] bg-white p-8 text-center shadow-sm">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#2348D6]">
                <Lock className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-extrabold text-[#141824]">
                Owner Sign-In Required
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52586A]">
                This admin dashboard is restricted exclusively to Dhaval Bodar&apos;s verified Google account. Visitors
                cannot create, edit, or delete projects or view inquiries.
              </p>

              {authError && (
                <p role="alert" className="mt-4 rounded-xl bg-[#FEF2F2] px-4 py-2.5 text-xs font-medium text-[#B91C1C]">
                  {authError}
                </p>
              )}

              <button
                type="button"
                disabled={authLoading}
                onClick={handleSignIn}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2348D6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B39B0] disabled:opacity-60"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Signing in…
                  </>
                ) : (
                  'Sign in with Google'
                )}
              </button>
            </div>
          )}

          {/* Gate 3: Signed in as someone other than the owner */}
          {authReady && user && !ownerVerified && (
            <div className="mx-auto my-8 max-w-md rounded-3xl border border-[#FECACA] bg-white p-8 text-center shadow-sm">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FEF2F2] text-[#B91C1C]">
                <ShieldAlert className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-extrabold text-[#141824]">
                Access Denied — Owner Only
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52586A]">
                You are signed in as <span className="font-semibold text-[#141824]">{user.email}</span>, which is not
                authorized to manage this portfolio. Both the dashboard and database security rules block non-owner
                access.
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#DCDFE9] bg-white px-5 py-2.5 text-xs font-semibold text-[#141824] transition-colors hover:border-[#2348D6] hover:text-[#2348D6]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sign Out &amp; Switch Account
              </button>
            </div>
          )}

          {/* Gate 4: Verified Owner */}
          {authReady && ownerVerified && activeTab === 'projects' && (
            <div className="space-y-6">
              {/* Feedback Alerts */}
              {projectError && (
                <div
                  role="alert"
                  className="flex items-start justify-between gap-3 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#B91C1C]"
                >
                  <span>{projectError}</span>
                  <button type="button" onClick={() => setProjectError(null)} aria-label="Dismiss error">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {projectStatus && (
                <div className="flex items-start justify-between gap-3 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-xs font-medium text-[#065F46]">
                  <span className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {projectStatus}
                  </span>
                  <button type="button" onClick={() => setProjectStatus(null)} aria-label="Dismiss notice">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {/* Editor Form */}
              {formState ? (
                <form onSubmit={handleSaveProject} className="space-y-6 rounded-3xl border border-[#DCDFE9] bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECEEF5] pb-4">
                    <div>
                      <h3 className="font-display text-2xl font-extrabold text-[#141824]">
                        {formState.editingId ? 'Edit Project & Images' : 'Add New Portfolio Project'}
                      </h3>
                      <p className="mt-1 text-xs text-[#646B7E]">
                        Set one main cover image and up to 8 additional gallery images.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setFormState(null);
                        setProjectError(null);
                      }}
                      className="rounded-full border border-[#DCDFE9] bg-[#FAF9F6] px-4 py-2 text-xs font-semibold text-[#141824] hover:border-[#2348D6]"
                    >
                      Cancel
                    </button>
                  </div>

                  {/* Basic Info */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label htmlFor="proj-title" className="block text-xs font-semibold text-[#434959]">
                        Project Title
                      </label>
                      <input
                        id="proj-title"
                        type="text"
                        required
                        value={formState.title}
                        onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                        placeholder="e.g., Aria — AI Employee for Small Businesses"
                        className="mt-1.5 w-full rounded-xl border border-[#DCDFE9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141824] focus:border-[#2348D6] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="proj-subtitle" className="block text-xs font-semibold text-[#434959]">
                        Subtitle
                      </label>
                      <input
                        id="proj-subtitle"
                        type="text"
                        required
                        value={formState.subtitle}
                        onChange={(e) => setFormState({ ...formState, subtitle: e.target.value })}
                        placeholder="e.g., Telegram NLP Booking Platform"
                        className="mt-1.5 w-full rounded-xl border border-[#DCDFE9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141824] focus:border-[#2348D6] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="proj-category" className="block text-xs font-semibold text-[#434959]">
                        Category
                      </label>
                      <select
                        id="proj-category"
                        value={formState.category}
                        onChange={(e) =>
                          setFormState({ ...formState, category: e.target.value as CraftCategory })
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#DCDFE9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141824] focus:border-[#2348D6] focus:bg-white focus:outline-none"
                      >
                        <option value="Functional">Functional</option>
                        <option value="UI/UX">UI/UX</option>
                        <option value="Fun">Fun</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="proj-year" className="block text-xs font-semibold text-[#434959]">
                        Year
                      </label>
                      <input
                        id="proj-year"
                        type="text"
                        required
                        value={formState.year}
                        onChange={(e) => setFormState({ ...formState, year: e.target.value })}
                        placeholder="2025"
                        className="mt-1.5 w-full rounded-xl border border-[#DCDFE9] bg-[#FAF9F6] px-3.5 py-2.5 font-mono text-sm text-[#141824] focus:border-[#2348D6] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="proj-github" className="block text-xs font-semibold text-[#434959]">
                        GitHub URL
                      </label>
                      <input
                        id="proj-github"
                        type="url"
                        value={formState.githubUrl}
                        onChange={(e) => setFormState({ ...formState, githubUrl: e.target.value })}
                        placeholder="https://github.com/Dhaval1409/..."
                        className="mt-1.5 w-full rounded-xl border border-[#DCDFE9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141824] focus:border-[#2348D6] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="proj-live" className="block text-xs font-semibold text-[#434959]">
                        Live Demo URL (optional)
                      </label>
                      <input
                        id="proj-live"
                        type="url"
                        value={formState.liveUrl}
                        onChange={(e) => setFormState({ ...formState, liveUrl: e.target.value })}
                        placeholder="https://your-project.vercel.app"
                        className="mt-1.5 w-full rounded-xl border border-[#DCDFE9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141824] focus:border-[#2348D6] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Checkboxes */}
                  <div className="flex flex-wrap gap-6 rounded-2xl border border-[#ECEEF5] bg-[#FAF9F6] px-4 py-3">
                    <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-[#141824]">
                      <input
                        type="checkbox"
                        checked={formState.featured}
                        onChange={(e) => setFormState({ ...formState, featured: e.target.checked })}
                        className="h-4 w-4 rounded border-[#DCDFE9] text-[#2348D6]"
                      />
                      Featured wide card (Hero &amp; Bento span)
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-[#141824]">
                      <input
                        type="checkbox"
                        checked={formState.interactivePlayground}
                        onChange={(e) =>
                          setFormState({ ...formState, interactivePlayground: e.target.checked })
                        }
                        className="h-4 w-4 rounded border-[#DCDFE9] text-[#2348D6]"
                      />
                      Interactive Geometric Playground Card
                    </label>
                  </div>

                  {/* Main Cover Image */}
                  <div className="rounded-2xl border border-[#DCDFE9] bg-[#FAF9F6] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-[#141824] uppercase tracking-wider">
                          Main Cover Image
                        </p>
                        <p className="text-xs text-[#646B7E]">
                          Shown on the project card, hero showcase, and top of the detail modal.
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-12">
                      <div className="md:col-span-5">
                        <div className="aspect-[16/10] overflow-hidden rounded-xl border border-[#DCDFE9] bg-white">
                          <ResilientImage
                            src={formState.image}
                            alt="Main cover preview"
                            fallbackTitle="Cover Preview"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col justify-between gap-3 md:col-span-7">
                        <div>
                          <label htmlFor="proj-main-image" className="block text-xs font-semibold text-[#434959]">
                            Main Image URL or Workspace Path
                          </label>
                          <input
                            id="proj-main-image"
                            type="text"
                            required
                            value={formState.image}
                            onChange={(e) => setFormState({ ...formState, image: e.target.value })}
                            placeholder="https://... or /assets/aistudio/..."
                            className="mt-1.5 w-full rounded-xl border border-[#DCDFE9] bg-white px-3.5 py-2.5 text-xs text-[#141824] focus:border-[#2348D6] focus:outline-none"
                          />
                        </div>

                        <div>
                          <p className="text-[11px] font-semibold text-[#646B7E]">Quick Studio Presets:</p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {WORKSPACE_ASSET_PRESETS.map((preset) => (
                              <button
                                key={preset.url}
                                type="button"
                                onClick={() => setFormState({ ...formState, image: preset.url })}
                                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                                  formState.image === preset.url
                                    ? 'border-[#2348D6] bg-[#2348D6] text-white'
                                    : 'border-[#DCDFE9] bg-white text-[#434959] hover:border-[#2348D6]'
                                }`}
                              >
                                {preset.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Multiple Gallery Images */}
                  <div className="rounded-2xl border border-[#DCDFE9] bg-[#FAF9F6] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-[#141824] uppercase tracking-wider">
                          Multiple Gallery Images ({formState.galleryImages.length}/8)
                        </p>
                        <p className="text-xs text-[#646B7E]">
                          Add extra screenshots or artwork. You can swap any gallery image into the Main Cover in one
                          click.
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                      <input
                        type="text"
                        value={newGalleryUrl}
                        onChange={(e) => setNewGalleryUrl(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddGalleryUrl();
                          }
                        }}
                        placeholder="Paste image URL (https://...) or local path (/src/assets/...)"
                        className="flex-1 rounded-xl border border-[#DCDFE9] bg-white px-3.5 py-2.5 text-xs text-[#141824] focus:border-[#2348D6] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddGalleryUrl()}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2348D6] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1B39B0] whitespace-nowrap shrink-0"
                      >
                        <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                        Add Image
                      </button>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-[#646B7E]">Quick add preset:</span>
                      {WORKSPACE_ASSET_PRESETS.map((preset) => (
                        <button
                          key={`gal-${preset.url}`}
                          type="button"
                          onClick={() => handleAddGalleryUrl(preset.url)}
                          className="rounded-full border border-[#DCDFE9] bg-white px-2.5 py-1 text-[11px] font-medium text-[#434959] transition-colors hover:border-[#2348D6] hover:text-[#2348D6]"
                        >
                          + {preset.label}
                        </button>
                      ))}
                    </div>

                    {formState.galleryImages.length > 0 && (
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {formState.galleryImages.map((imgUrl, idx) => (
                          <div
                            key={`${imgUrl}-${idx}`}
                            className="flex flex-col overflow-hidden rounded-xl border border-[#DCDFE9] bg-white"
                          >
                            <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#ECEEF5] bg-[#EEF2FF]">
                              <ResilientImage
                                src={imgUrl}
                                alt={`Gallery image ${idx + 1}`}
                                fallbackTitle={`Image ${idx + 1}`}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex items-center justify-between gap-2 p-2.5">
                              <button
                                type="button"
                                onClick={() => handlePromoteGalleryToMain(idx)}
                                className="inline-flex items-center gap-1 rounded-full border border-[#DCDFE9] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-semibold text-[#141824] transition-colors hover:border-[#2348D6] hover:text-[#2348D6]"
                              >
                                <ArrowLeftRight className="h-3 w-3" aria-hidden="true" />
                                Make Main
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveGalleryAt(idx)}
                                aria-label={`Remove gallery image ${idx + 1}`}
                                className="inline-flex items-center gap-1 rounded-full border border-[#FECACA] bg-[#FEF2F2] px-2.5 py-1 text-[11px] font-semibold text-[#B91C1C] transition-colors hover:bg-[#FEE2E2]"
                              >
                                <Trash2 className="h-3 w-3" aria-hidden="true" />
                                Remove
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Summary, Highlights, Stack */}
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="proj-summary" className="block text-xs font-semibold text-[#434959]">
                        Project Summary
                      </label>
                      <textarea
                        id="proj-summary"
                        rows={3}
                        required
                        value={formState.summary}
                        onChange={(e) => setFormState({ ...formState, summary: e.target.value })}
                        placeholder="Describe what you built, the architecture, and impact..."
                        className="mt-1.5 w-full rounded-xl border border-[#DCDFE9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141824] focus:border-[#2348D6] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div>
                        <label htmlFor="proj-highlights" className="block text-xs font-semibold text-[#434959]">
                          Key Highlights (one per line)
                        </label>
                        <textarea
                          id="proj-highlights"
                          rows={4}
                          value={formState.highlightsText}
                          onChange={(e) => setFormState({ ...formState, highlightsText: e.target.value })}
                          placeholder={'Built AI chat engine...\nDesigned shared slot engine...'}
                          className="mt-1.5 w-full rounded-xl border border-[#DCDFE9] bg-[#FAF9F6] px-3.5 py-2.5 text-xs text-[#141824] focus:border-[#2348D6] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="proj-stack" className="block text-xs font-semibold text-[#434959]">
                          Tech Stack (comma-separated)
                        </label>
                        <textarea
                          id="proj-stack"
                          rows={4}
                          value={formState.stackText}
                          onChange={(e) => setFormState({ ...formState, stackText: e.target.value })}
                          placeholder="Next.js, TypeScript, Node.js, MongoDB"
                          className="mt-1.5 w-full rounded-xl border border-[#DCDFE9] bg-[#FAF9F6] px-3.5 py-2.5 text-xs text-[#141824] focus:border-[#2348D6] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#ECEEF5] pt-4">
                    <button
                      type="button"
                      onClick={() => setFormState(null)}
                      className="rounded-full border border-[#DCDFE9] bg-white px-5 py-2.5 text-xs font-semibold text-[#141824] hover:border-[#2348D6]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={savingProject}
                      className="inline-flex items-center gap-2 rounded-full bg-[#2348D6] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1B39B0] disabled:opacity-60"
                    >
                      {savingProject ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          Saving…
                        </>
                      ) : (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {formState.editingId ? 'Save Changes' : 'Publish Project'}
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  {/* Projects Toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-extrabold text-[#141824]">
                        Portfolio Projects ({projects.length})
                      </h3>
                      <p className="text-xs text-[#646B7E]">
                        {usingDefaultProjects
                          ? 'Currently displaying built-in starter projects. Import them to customize images & details in Firestore.'
                          : 'Live projects synced directly from your private owner database.'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {(usingDefaultProjects || missingDefaultProjects.length > 0) && (
                        <button
                          type="button"
                          disabled={seedingDefaults}
                          onClick={() =>
                            void handleSeedDefaults(
                              usingDefaultProjects ? DEFAULT_PROJECTS : missingDefaultProjects,
                              usingDefaultProjects ? 0 : projects.length
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-full border border-[#2348D6] bg-white px-4 py-2.5 text-xs font-semibold text-[#2348D6] transition-colors hover:bg-[#EEF2FF] disabled:opacity-60"
                        >
                          {seedingDefaults ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          ) : (
                            <Database className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {usingDefaultProjects
                            ? 'Import Starter Projects'
                            : `Sync New (${missingDefaultProjects.length})`}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setProjectError(null);
                          setProjectStatus(null);
                          setFormState({ ...EMPTY_FORM });
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-[#2348D6] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1B39B0]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        New Project
                      </button>
                    </div>
                  </div>

                  {/* Starter Import Callout if DB is empty */}
                  {usingDefaultProjects && (
                    <div className="rounded-2xl border border-[#C7D2FE] bg-[#EEF2FF] p-4 text-xs text-[#1E3A8A]">
                      <div className="flex items-start gap-2.5">
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#2348D6]" aria-hidden="true" />
                        <p className="leading-relaxed">
                          Your database has 0 saved projects yet, so the public site is showing starter previews. Click{' '}
                          <span className="font-bold">Import Starter Projects</span> above to save them to Firestore so
                          you can edit their main cover images, add multi-image galleries, or delete any item—or click{' '}
                          <span className="font-bold">New Project</span> to start fresh.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Project List */}
                  <div className="space-y-3">
                    {projects.map((project, index) => {
                      const totalImages = 1 + project.galleryImages.length;
                      const confirmingDelete = confirmDeleteProjectId === project.id;

                      return (
                        <div
                          key={project.id}
                          className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E0E3ED] bg-white p-4 sm:flex-row sm:items-center"
                        >
                          <div className="flex items-center gap-3 sm:gap-4">
                            {/* Order Controls (Up / Down) */}
                            <div className="flex shrink-0 flex-col items-center gap-1">
                              <button
                                type="button"
                                disabled={index === 0 || reordering || seedingDefaults}
                                onClick={() => void handleMoveProject(index, -1)}
                                aria-label={`Move ${project.title} up`}
                                title="Move Up"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#DCDFE9] bg-[#FAF9F6] text-[#141824] transition-colors hover:border-[#2348D6] hover:text-[#2348D6] disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="font-mono text-[11px] font-semibold text-[#646B7E] tabular-nums">
                                #{index + 1}
                              </span>
                              <button
                                type="button"
                                disabled={index === projects.length - 1 || reordering || seedingDefaults}
                                onClick={() => void handleMoveProject(index, 1)}
                                aria-label={`Move ${project.title} down`}
                                title="Move Down"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#DCDFE9] bg-[#FAF9F6] text-[#141824] transition-colors hover:border-[#2348D6] hover:text-[#2348D6] disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-[#ECEEF5] bg-[#EEF2FF] sm:w-24">
                              <ResilientImage
                                src={project.image}
                                alt={project.title}
                                fallbackTitle={project.title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 text-xs text-[#646B7E]">
                                <span className="font-semibold text-[#2348D6]">{project.category}</span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums">{project.year}</span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {totalImages} {totalImages === 1 ? 'image' : 'images'}
                                </span>
                                {project.featured && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-semibold text-[#059669]">Featured</span>
                                  </>
                                )}
                              </div>
                              <h4 className="mt-0.5 font-display text-base font-bold text-[#141824] sm:text-lg">
                                {project.title}
                              </h4>
                              <p className="line-clamp-1 text-xs text-[#52586A]">{project.subtitle}</p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            {usingDefaultProjects ? (
                              <button
                                type="button"
                                onClick={() => void handleSeedDefaults(DEFAULT_PROJECTS, 0)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDFE9] bg-[#FAF9F6] px-3.5 py-2 text-xs font-semibold text-[#141824] hover:border-[#2348D6] hover:text-[#2348D6]"
                              >
                                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                                Import to Edit
                              </button>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setProjectError(null);
                                    setProjectStatus(null);
                                    setFormState(projectToForm(project));
                                  }}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDFE9] bg-[#FAF9F6] px-3.5 py-2 text-xs font-semibold text-[#141824] transition-colors hover:border-[#2348D6] hover:text-[#2348D6]"
                                >
                                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                                  Edit &amp; Images
                                </button>

                                {confirmingDelete ? (
                                  <div className="inline-flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      disabled={deletingProjectId === project.id}
                                      onClick={() => handleDeleteProject(project.id)}
                                      className="inline-flex items-center gap-1 rounded-full bg-[#B91C1C] px-3 py-2 text-xs font-semibold text-white hover:bg-[#991B1B] disabled:opacity-60"
                                    >
                                      {deletingProjectId === project.id ? 'Deleting…' : 'Confirm'}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteProjectId(null)}
                                      className="rounded-full border border-[#DCDFE9] bg-white px-3 py-2 text-xs font-semibold text-[#52586A]"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteProjectId(project.id)}
                                    className="inline-flex items-center gap-1 rounded-full border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs font-semibold text-[#B91C1C] transition-colors hover:bg-[#FEE2E2]"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    Delete
                                  </button>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Inquiries Tab */}
          {authReady && ownerVerified && activeTab === 'inquiries' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#141824]">
                    Visitor Inquiries ({inquiries.length})
                  </h3>
                  <p className="text-xs text-[#646B7E]">
                    Messages submitted from your contact section—readable only by you.
                  </p>
                </div>

                <button
                  type="button"
                  disabled={inquiriesLoading}
                  onClick={() => void loadInquiries()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDFE9] bg-white px-4 py-2 text-xs font-semibold text-[#141824] hover:border-[#2348D6]"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${inquiriesLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
                  Refresh
                </button>
              </div>

              {inquiriesError && (
                <p role="alert" className="rounded-2xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs text-[#B91C1C]">
                  {inquiriesError}
                </p>
              )}

              {inquiriesLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-6 w-6 animate-spin text-[#2348D6]" aria-hidden="true" />
                </div>
              ) : inquiries.length === 0 ? (
                <div className="rounded-2xl border border-[#E0E3ED] bg-white p-10 text-center">
                  <Inbox className="mx-auto h-7 w-7 text-[#8E95A8]" aria-hidden="true" />
                  <p className="mt-2 text-sm font-semibold text-[#141824]">No inquiries yet</p>
                  <p className="mt-1 text-xs text-[#646B7E]">
                    Messages sent through the Contact form will appear right here.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => {
                    const confirming = confirmDeleteInquiryId === inq.id;
                    return (
                      <div key={inq.id} className="rounded-2xl border border-[#E0E3ED] bg-white p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#646B7E]">
                              <span className="font-semibold text-[#2348D6]">{inq.track}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{inq.createdAtLabel}</span>
                            </div>
                            <h4 className="mt-1 font-display text-lg font-bold text-[#141824]">{inq.name}</h4>
                            <a
                              href={`mailto:${inq.email}`}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#2348D6] hover:underline"
                            >
                              {inq.email}
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </div>

                          <div className="flex items-center gap-2">
                            {confirming ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteInquiry(inq.id)}
                                  className="rounded-full bg-[#B91C1C] px-3 py-1.5 text-xs font-semibold text-white"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteInquiryId(null)}
                                  className="rounded-full border border-[#DCDFE9] px-3 py-1.5 text-xs font-semibold text-[#52586A]"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteInquiryId(inq.id)}
                                className="inline-flex items-center gap-1 rounded-full border border-[#FECACA] bg-[#FEF2F2] px-3 py-1.5 text-xs font-semibold text-[#B91C1C]"
                              >
                                <Trash2 className="h-3 w-3" aria-hidden="true" />
                                Delete
                              </button>
                            )}
                          </div>
                        </div>
                        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#434959]">
                          {inq.message}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

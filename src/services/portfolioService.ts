import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type { CraftCategory, ProjectItem } from '../data/portfolioData';

export interface SavedInquiryRecord {
  id: string;
  name: string;
  email: string;
  track: 'Functional Engineering' | 'UI/UX Design' | 'Fun Visuals' | 'Software Developer Role';
  message: string;
  createdAtLabel: string;
}

export function isValidImageSrc(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 1000) return false;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isValidExternalUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.length > 500) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function slugifyProjectId(title: string): string {
  const clean = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return clean || `project-${Date.now()}`;
}

export async function fetchProjectsFromFirestore(): Promise<ProjectItem[]> {
  const path = 'projects';
  try {
    const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(50));
    const snapshot = await getDocs(q);
    const items: ProjectItem[] = snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        title: String(data.title ?? ''),
        subtitle: String(data.subtitle ?? ''),
        category: (data.category as CraftCategory) ?? 'Functional',
        year: String(data.year ?? '2025'),
        featured: Boolean(data.featured),
        image: String(data.image ?? ''),
        galleryImages: Array.isArray(data.galleryImages)
          ? data.galleryImages.filter((item): item is string => typeof item === 'string').slice(0, 8)
          : [],
        interactivePlayground: Boolean(data.interactivePlayground),
        summary: String(data.summary ?? ''),
        highlights: Array.isArray(data.highlights)
          ? data.highlights.filter((item): item is string => typeof item === 'string').slice(0, 10)
          : [],
        stack: Array.isArray(data.stack)
          ? data.stack.filter((item): item is string => typeof item === 'string').slice(0, 15)
          : [],
        githubUrl: String(data.githubUrl ?? ''),
        liveUrl: typeof data.liveUrl === 'string' && data.liveUrl ? data.liveUrl : undefined,
        sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : undefined,
      };
    });

    items.sort((a, b) => {
      const orderA = typeof a.sortOrder === 'number' ? a.sortOrder : 9999;
      const orderB = typeof b.sortOrder === 'number' ? b.sortOrder : 9999;
      return orderA - orderB;
    });

    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export interface ProjectPayloadInput {
  title: string;
  subtitle: string;
  category: CraftCategory;
  year: string;
  featured: boolean;
  image: string;
  galleryImages: string[];
  interactivePlayground: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  sortOrder?: number;
}

export function validateProjectInput(input: ProjectPayloadInput): string | null {
  const title = input.title.trim();
  const subtitle = input.subtitle.trim();
  const year = input.year.trim();
  const summary = input.summary.trim();
  const image = input.image.trim();

  if (title.length < 2 || title.length > 120) return 'Title must be between 2 and 120 characters.';
  if (subtitle.length < 2 || subtitle.length > 160) return 'Subtitle must be between 2 and 160 characters.';
  if (!/^[0-9]{4}(-[0-9]{4})?$/.test(year)) return 'Year must look like 2025 or 2025-2026.';
  if (!isValidImageSrc(image)) return 'Main cover image must be a valid https:// URL or / local path.';
  if (input.galleryImages.length > 8) return 'Gallery supports up to 8 additional images per project.';
  if (input.galleryImages.some((url) => !isValidImageSrc(url))) {
    return 'Every gallery image must be a valid https:// URL or / local path.';
  }
  if (summary.length < 10 || summary.length > 1200) return 'Summary must be between 10 and 1200 characters.';
  if (!isValidExternalUrl(input.githubUrl)) return 'GitHub URL must be a valid http(s) URL.';
  if (input.liveUrl && !isValidExternalUrl(input.liveUrl)) return 'Live URL must be a valid http(s) URL.';
  return null;
}

export async function createOrUpdateProject(
  input: ProjectPayloadInput,
  ownerUid: string,
  existingId?: string
): Promise<string> {
  const cleanGallery = input.galleryImages.map((u) => u.trim()).filter(Boolean).slice(0, 8);
  const cleanHighlights = input.highlights.map((h) => h.trim()).filter(Boolean).slice(0, 10);
  const cleanStack = input.stack.map((s) => s.trim()).filter(Boolean).slice(0, 15);
  const cleanLiveUrl = input.liveUrl?.trim() || '';

  if (existingId) {
    const path = `projects/${existingId}`;
    try {
      const updatePayload: Record<string, unknown> = {
        title: input.title.trim(),
        subtitle: input.subtitle.trim(),
        category: input.category,
        year: input.year.trim(),
        featured: Boolean(input.featured),
        image: input.image.trim(),
        galleryImages: cleanGallery,
        interactivePlayground: Boolean(input.interactivePlayground),
        summary: input.summary.trim(),
        highlights: cleanHighlights,
        stack: cleanStack,
        githubUrl: input.githubUrl.trim(),
        liveUrl: cleanLiveUrl,
        updatedAt: serverTimestamp(),
      };
      await updateDoc(doc(db, 'projects', existingId), updatePayload);
      return existingId;
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  } else {
    const newId = `${slugifyProjectId(input.title)}-${Date.now().toString(36)}`;
    const path = `projects/${newId}`;
    try {
      const createPayload: Record<string, unknown> = {
        title: input.title.trim(),
        subtitle: input.subtitle.trim(),
        category: input.category,
        year: input.year.trim(),
        featured: Boolean(input.featured),
        image: input.image.trim(),
        galleryImages: cleanGallery,
        interactivePlayground: Boolean(input.interactivePlayground),
        summary: input.summary.trim(),
        highlights: cleanHighlights,
        stack: cleanStack,
        githubUrl: input.githubUrl.trim(),
        sortOrder: typeof input.sortOrder === 'number' ? input.sortOrder : 0,
        ownerUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (cleanLiveUrl) {
        createPayload.liveUrl = cleanLiveUrl;
      }
      await setDoc(doc(db, 'projects', newId), createPayload);
      return newId;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  }
}

export async function seedDefaultProjectsToFirestore(
  projects: ProjectItem[],
  ownerUid: string,
  startingOrder = 0
): Promise<void> {
  for (let index = 0; index < projects.length; index++) {
    const item = projects[index];
    const safeId = slugifyProjectId(item.id || item.title);
    const path = `projects/${safeId}`;
    try {
      const payload: Record<string, unknown> = {
        title: item.title,
        subtitle: item.subtitle,
        category: item.category,
        year: item.year,
        featured: item.featured,
        image: item.image,
        galleryImages: item.galleryImages.slice(0, 8),
        interactivePlayground: item.interactivePlayground,
        summary: item.summary,
        highlights: item.highlights.slice(0, 10),
        stack: item.stack.slice(0, 15),
        githubUrl: item.githubUrl,
        sortOrder: startingOrder + index,
        ownerUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (item.liveUrl) {
        payload.liveUrl = item.liveUrl;
      }
      await setDoc(doc(db, 'projects', safeId), payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }
}

export async function reorderProjectsInFirestore(orderedProjectIds: string[]): Promise<void> {
  const path = 'projects';
  try {
    const batch = writeBatch(db);
    orderedProjectIds.forEach((projectId, index) => {
      batch.update(doc(db, 'projects', projectId), {
        sortOrder: index,
        updatedAt: serverTimestamp(),
      });
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteProjectFromFirestore(projectId: string): Promise<void> {
  const path = `projects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitInquiryToFirestore(input: {
  name: string;
  email: string;
  track: SavedInquiryRecord['track'];
  message: string;
}): Promise<string> {
  const path = 'inquiries';
  try {
    const docRef = await addDoc(collection(db, path), {
      name: input.name.trim().slice(0, 100),
      email: input.email.trim().slice(0, 160),
      track: input.track,
      message: input.message.trim().slice(0, 2000),
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchInquiriesForAdmin(): Promise<SavedInquiryRecord[]> {
  const path = 'inquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      const ts = data.createdAt?.toDate ? data.createdAt.toDate() : null;
      return {
        id: docSnap.id,
        name: String(data.name ?? ''),
        email: String(data.email ?? ''),
        track: (data.track as SavedInquiryRecord['track']) ?? 'Functional Engineering',
        message: String(data.message ?? ''),
        createdAtLabel: ts
          ? ts.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
          : 'Recent',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteInquiryFromAdmin(inquiryId: string): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

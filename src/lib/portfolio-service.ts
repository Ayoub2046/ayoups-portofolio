import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { DEFAULT_PORTFOLIO } from '@/data/defaultPortfolio';
import { getSupabaseAdmin, getSupabasePublic, isSupabaseConfigured } from './supabase';
import type {
  AchievementItem,
  ContactMessage,
  EducationItem,
  ExperienceItem,
  PortfolioPayload,
  ProfileData,
  ProjectItem,
  PublicationItem,
  ResearchInterestItem,
  SkillGroup,
  VentureInfo,
} from '@/types/portfolio';

export type CollectionResource =
  | 'projects'
  | 'experiences'
  | 'education'
  | 'publications'
  | 'achievements'
  | 'skills'
  | 'research_interests';

interface LocalStoreSchema {
  profile: ProfileData;
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  publications: PublicationItem[];
  achievements: AchievementItem[];
  skills: SkillGroup[];
  research_interests: ResearchInterestItem[];
  venture: VentureInfo;
  contact_messages: ContactMessage[];
}

const LOCAL_DATA_DIR = join(process.cwd(), 'data');
const LOCAL_DATA_FILE = join(LOCAL_DATA_DIR, 'local-portfolio.json');

let memoryFallbackStore: LocalStoreSchema | null = null;

function createSeedStore(): LocalStoreSchema {
  return structuredClone({
    profile: DEFAULT_PORTFOLIO.profile,
    projects: DEFAULT_PORTFOLIO.projects,
    experiences: DEFAULT_PORTFOLIO.experiences,
    education: DEFAULT_PORTFOLIO.education,
    publications: DEFAULT_PORTFOLIO.publications,
    achievements: DEFAULT_PORTFOLIO.achievements,
    skills: DEFAULT_PORTFOLIO.skills,
    research_interests: DEFAULT_PORTFOLIO.research_interests,
    venture: DEFAULT_PORTFOLIO.venture,
    contact_messages: [
      {
        id: 'msg-welcome',
        sender_name: 'Deep Learning Indaba Peer',
        sender_email: 'researcher@african-ai.org',
        subject: 'Collaboration on Somali TTS (Maay & Maxaatiri)',
        message:
          'Salaam Ayuob! Saw your CaawiyeAI Somali TTS work on Hugging Face and your JETIR paper. Would love to collaborate on low-resource African speech synthesis datasets.',
        is_read: false,
        created_at: new Date().toISOString(),
      },
    ],
  });
}

function readLocalStore(): { store: LocalStoreSchema; source: 'local-file' | 'seed' } {
  try {
    if (existsSync(LOCAL_DATA_FILE)) {
      const raw = readFileSync(LOCAL_DATA_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<LocalStoreSchema>;
      const seed = createSeedStore();
      return {
        source: 'local-file',
        store: {
          ...seed,
          ...parsed,
          profile: { ...seed.profile, ...(parsed.profile ?? {}) },
          venture: { ...seed.venture, ...(parsed.venture ?? {}) },
        },
      };
    }
  } catch {
    // Fall back to memory/seed store
  }
  if (memoryFallbackStore) {
    return { source: 'seed', store: memoryFallbackStore };
  }
  memoryFallbackStore = createSeedStore();
  return { source: 'seed', store: memoryFallbackStore };
}

function writeLocalStore(store: LocalStoreSchema): void {
  memoryFallbackStore = store;
  try {
    if (!existsSync(LOCAL_DATA_DIR)) {
      mkdirSync(LOCAL_DATA_DIR, { recursive: true });
    }
    writeFileSync(LOCAL_DATA_FILE, JSON.stringify(store, null, 2), 'utf8');
  } catch {
    // Read-only serverless environment (e.g. Vercel without Supabase yet) -> keep in memory
  }
}

function normalizeArray<T>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[];
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      return [];
    }
  }
  return [];
}

export async function getFullPortfolio(includeUnread = false): Promise<PortfolioPayload> {
  if (isSupabaseConfigured()) {
    const client = includeUnread ? getSupabaseAdmin() : getSupabasePublic();
    if (client) {
      try {
        const [
          profileRes,
          projectsRes,
          experiencesRes,
          educationRes,
          publicationsRes,
          achievementsRes,
          skillsRes,
          researchRes,
          ventureRes,
          unreadRes,
        ] = await Promise.all([
          client.from('profile').select('*').eq('id', 'main').maybeSingle(),
          client.from('projects').select('*').order('sort_order', { ascending: true }),
          client.from('experiences').select('*').order('sort_order', { ascending: true }),
          client.from('education').select('*').order('sort_order', { ascending: true }),
          client.from('publications').select('*').order('sort_order', { ascending: true }),
          client.from('achievements').select('*').order('sort_order', { ascending: true }),
          client.from('skills').select('*').order('sort_order', { ascending: true }),
          client.from('research_interests').select('*').order('sort_order', { ascending: true }),
          client.from('ventures').select('*').eq('id', 'jsom-tech').maybeSingle(),
          includeUnread
            ? client
                .from('contact_messages')
                .select('id', { count: 'exact', head: true })
                .eq('is_read', false)
            : Promise.resolve({ count: 0, error: null }),
        ]);

        const hasTables = !profileRes.error && !projectsRes.error;
        if (hasTables) {
          const seed = DEFAULT_PORTFOLIO;
          return {
            profile: (profileRes.data as ProfileData | null) ?? seed.profile,
            projects:
              projectsRes.data && projectsRes.data.length > 0
                ? projectsRes.data.map((p) => ({
                    ...p,
                    highlights: normalizeArray<string>(p.highlights),
                    technologies: normalizeArray<string>(p.technologies),
                  }))
                : seed.projects,
            experiences:
              experiencesRes.data && experiencesRes.data.length > 0
                ? experiencesRes.data.map((e) => ({
                    ...e,
                    highlights: normalizeArray<string>(e.highlights),
                  }))
                : seed.experiences,
            education:
              educationRes.data && educationRes.data.length > 0
                ? educationRes.data.map((e) => ({
                    ...e,
                    coursework: normalizeArray<string>(e.coursework),
                    learning_interests: normalizeArray<string>(e.learning_interests),
                  }))
                : seed.education,
            publications:
              publicationsRes.data && publicationsRes.data.length > 0
                ? publicationsRes.data.map((p) => ({
                    ...p,
                    research_areas: normalizeArray<string>(p.research_areas),
                  }))
                : seed.publications,
            achievements:
              achievementsRes.data && achievementsRes.data.length > 0
                ? (achievementsRes.data as AchievementItem[])
                : seed.achievements,
            skills:
              skillsRes.data && skillsRes.data.length > 0
                ? skillsRes.data.map((s) => ({
                    ...s,
                    skills: normalizeArray<string>(s.skills),
                  }))
                : seed.skills,
            research_interests:
              researchRes.data && researchRes.data.length > 0
                ? (researchRes.data as ResearchInterestItem[])
                : seed.research_interests,
            venture: ventureRes.data
              ? {
                  ...(ventureRes.data as VentureInfo),
                  services: normalizeArray<string>(ventureRes.data.services),
                  community_impact: normalizeArray<string>(ventureRes.data.community_impact),
                  career_goals: normalizeArray<string>(ventureRes.data.career_goals),
                }
              : seed.venture,
            meta: {
              dataSource: 'supabase',
              unreadMessages: unreadRes.count ?? 0,
            },
          };
        }
      } catch (err) {
        console.error('[portfolio-service] Supabase fetch failed, falling back to local store:', err);
      }
    }
  }

  const { store, source } = readLocalStore();
  return {
    profile: store.profile,
    projects: [...store.projects].sort((a, b) => a.sort_order - b.sort_order),
    experiences: [...store.experiences].sort((a, b) => a.sort_order - b.sort_order),
    education: [...store.education].sort((a, b) => a.sort_order - b.sort_order),
    publications: [...store.publications].sort((a, b) => a.sort_order - b.sort_order),
    achievements: [...store.achievements].sort((a, b) => a.sort_order - b.sort_order),
    skills: [...store.skills].sort((a, b) => a.sort_order - b.sort_order),
    research_interests: [...store.research_interests].sort((a, b) => a.sort_order - b.sort_order),
    venture: store.venture,
    meta: {
      dataSource: source,
      unreadMessages: store.contact_messages.filter((m) => !m.is_read).length,
    },
  };
}

function isPermissionError(err: { code?: string; message?: string } | null | undefined): boolean {
  if (!err) return false;
  return err.code === '42501' || /permission denied/i.test(err.message || '');
}

export async function updateProfile(patch: Partial<ProfileData>): Promise<ProfileData> {
  const payload = { ...patch, id: 'main', updated_at: new Date().toISOString() };
  const admin = getSupabaseAdmin();
  if (admin) {
    const { data, error } = await admin.from('profile').upsert(payload).select().single();
    if (!error && data) return data as ProfileData;
    if (!isPermissionError(error)) {
      throw new Error(error?.message || 'Failed to update profile in Supabase');
    }
    console.warn('[portfolio-service] Supabase 42501 on profile write — persisting locally until fix-grants.sql is run.');
  }

  const { store } = readLocalStore();
  store.profile = { ...store.profile, ...payload };
  writeLocalStore(store);
  return store.profile;
}

export async function updateVenture(patch: Partial<VentureInfo>): Promise<VentureInfo> {
  const payload = { ...patch, id: 'jsom-tech' };
  const admin = getSupabaseAdmin();
  if (admin) {
    const { data, error } = await admin
      .from('ventures')
      .upsert({ ...payload, updated_at: new Date().toISOString() })
      .select()
      .single();
    if (!error && data) return data as VentureInfo;
    if (!isPermissionError(error)) {
      throw new Error(error?.message || 'Failed to update venture in Supabase');
    }
  }

  const { store } = readLocalStore();
  store.venture = { ...store.venture, ...payload };
  writeLocalStore(store);
  return store.venture;
}

export async function createCollectionItem<T extends Record<string, unknown>>(
  resource: CollectionResource,
  item: T
): Promise<T & { id: string }> {
  const admin = getSupabaseAdmin();
  const cleanItem: Record<string, unknown> = { ...item };
  delete cleanItem.id;

  if (resource === 'projects' && !cleanItem.slug) {
    const titleStr = String(cleanItem.title || 'project');
    cleanItem.slug =
      titleStr
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
      '-' +
      Math.floor(1000 + Math.random() * 9000);
  }

  if (admin) {
    const { data, error } = await admin.from(resource).insert(cleanItem).select().single();
    if (!error && data) return data as T & { id: string };
    if (!isPermissionError(error)) {
      throw new Error(error?.message || `Failed to create item in ${resource}`);
    }
  }

  const { store } = readLocalStore();
  const created = {
    ...cleanItem,
    id: randomUUID(),
    created_at: new Date().toISOString(),
  } as unknown as T & { id: string };

  (store[resource] as unknown as Array<Record<string, unknown>>).push(created);
  writeLocalStore(store);
  return created;
}

export async function updateCollectionItem<T extends Record<string, unknown>>(
  resource: CollectionResource,
  id: string,
  patch: Partial<T>
): Promise<T & { id: string }> {
  const admin = getSupabaseAdmin();
  const cleanPatch: Record<string, unknown> = { ...patch };
  delete cleanPatch.id;

  if (admin) {
    const { data, error } = await admin
      .from(resource)
      .update(cleanPatch)
      .eq('id', id)
      .select()
      .single();
    if (!error && data) return data as T & { id: string };
    if (!isPermissionError(error)) {
      throw new Error(error?.message || `Failed to update item in ${resource}`);
    }
  }

  const { store } = readLocalStore();
  const arr = store[resource] as unknown as Array<Record<string, unknown>>;
  const idx = arr.findIndex((item) => item.id === id);
  if (idx === -1) throw new Error('Record not found');
  arr[idx] = { ...arr[idx], ...cleanPatch, id };
  writeLocalStore(store);
  return arr[idx] as unknown as T & { id: string };
}

export async function deleteCollectionItem(
  resource: CollectionResource,
  id: string
): Promise<void> {
  const admin = getSupabaseAdmin();
  if (admin) {
    const { error } = await admin.from(resource).delete().eq('id', id);
    if (!error) return;
    if (!isPermissionError(error)) {
      throw new Error(error.message || `Failed to delete item in ${resource}`);
    }
  }

  const { store } = readLocalStore();
  const arr = store[resource] as unknown as Array<Record<string, unknown>>;
  const next = arr.filter((item) => item.id !== id);
  (store as unknown as Record<string, unknown>)[resource] = next;
  writeLocalStore(store);
}

export async function listContactMessages(): Promise<ContactMessage[]> {
  const admin = getSupabaseAdmin();
  if (admin) {
    const { data, error } = await admin
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) return data as ContactMessage[];
  }
  const { store } = readLocalStore();
  return [...store.contact_messages].sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function createContactMessage(input: {
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
}): Promise<ContactMessage> {
  const client = getSupabaseAdmin() || getSupabasePublic();
  if (client) {
    const { data, error } = await client
      .from('contact_messages')
      .insert({
        sender_name: input.sender_name,
        sender_email: input.sender_email,
        subject: input.subject,
        message: input.message,
        is_read: false,
      })
      .select()
      .single();
    if (!error && data) return data as ContactMessage;
    throw new Error(error?.message || 'Failed to save message');
  }

  const { store } = readLocalStore();
  const created: ContactMessage = {
    id: randomUUID(),
    sender_name: input.sender_name,
    sender_email: input.sender_email,
    subject: input.subject,
    message: input.message,
    is_read: false,
    created_at: new Date().toISOString(),
  };
  store.contact_messages.unshift(created);
  writeLocalStore(store);
  return created;
}

export async function updateContactMessage(
  id: string,
  patch: { is_read: boolean }
): Promise<ContactMessage> {
  const admin = getSupabaseAdmin();
  if (admin) {
    const { data, error } = await admin
      .from('contact_messages')
      .update(patch)
      .eq('id', id)
      .select()
      .single();
    if (!error && data) return data as ContactMessage;
    throw new Error(error?.message || 'Failed to update message');
  }
  const { store } = readLocalStore();
  const msg = store.contact_messages.find((m) => m.id === id);
  if (!msg) throw new Error('Message not found');
  msg.is_read = patch.is_read;
  writeLocalStore(store);
  return msg;
}

export async function deleteContactMessage(id: string): Promise<void> {
  const admin = getSupabaseAdmin();
  if (admin) {
    const { error } = await admin.from('contact_messages').delete().eq('id', id);
    if (!error) return;
    throw new Error(error.message || 'Failed to delete message');
  }
  const { store } = readLocalStore();
  store.contact_messages = store.contact_messages.filter((m) => m.id !== id);
  writeLocalStore(store);
}

export async function resetLocalSeed(): Promise<void> {
  if (isSupabaseConfigured()) {
    throw new Error('Reset is only available in local mode. Use Supabase SQL Editor to re-seed.');
  }
  const fresh = createSeedStore();
  writeLocalStore(fresh);
}

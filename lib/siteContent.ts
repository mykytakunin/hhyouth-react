import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import defaultContent from '@/data/siteContent.json';

export type NavLink = { label: string; href: string };
export type EventContent = { date: string; title: string; type: string; place: string; note: string };
export type PersonContent = { name: string; role: string; district: string; fact: string; image: string };
export type MerchContent = { src: string; alt: string };

export type SiteContent = {
  site: {
    brand: string;
    location: string;
  };
  nav: NavLink[];
  hero: {
    eyebrow: string;
    title: string[];
    text: string;
    ctaLabel: string;
    ctaHref: string;
    image: string;
    imageAlt: string;
    script: string;
    rail: string[];
  };
  events: {
    title: string;
    image: string;
    imageAlt: string;
    allLabel: string;
    allHref: string;
    items: EventContent[];
  };
  bestiary: {
    title: string;
    intro: string;
    allLabel: string;
    allHref: string;
    people: PersonContent[];
  };
  merch: {
    title: string;
    text: string;
    ctaLabel: string;
    ctaHref: string;
    items: MerchContent[];
  };
  submit: {
    title: string;
    text: string;
    ctaLabel: string;
    ctaHref: string;
    image: string;
  };
  footer: {
    brand: string;
    note: string;
    socials: NavLink[];
    legal: string;
    locale: string;
  };
};

const contentPath = path.join(process.cwd(), 'data', 'siteContent.json');
const contentId = 'main';

type SupabaseRow = { content: SiteContent };

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, '');
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? { url, key } : null;
}

function supabaseHeaders(key: string) {
  return {
    apikey: key,
    authorization: `Bearer ${key}`,
    'content-type': 'application/json'
  };
}

async function getSupabaseContent(config: { url: string; key: string }) {
  const response = await fetch(`${config.url}/rest/v1/site_content?id=eq.${contentId}&select=content`, {
    headers: supabaseHeaders(config.key),
    cache: 'no-store'
  });

  if (!response.ok) {
    throw new Error(`Supabase content read failed: ${response.status}`);
  }

  const rows = await response.json() as SupabaseRow[];
  return rows[0]?.content;
}

async function saveSupabaseContent(config: { url: string; key: string }, content: SiteContent) {
  const response = await fetch(`${config.url}/rest/v1/site_content?on_conflict=id`, {
    method: 'POST',
    headers: {
      ...supabaseHeaders(config.key),
      prefer: 'resolution=merge-duplicates'
    },
    body: JSON.stringify([{ id: contentId, content }])
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Supabase content save failed: ${response.status} ${details}`);
  }
}

export async function getSiteContent(): Promise<SiteContent> {
  const supabase = getSupabaseConfig();
  if (supabase) {
    const cloudContent = await getSupabaseContent(supabase);
    if (cloudContent) return cloudContent;

    const fallback = defaultContent as SiteContent;
    await saveSupabaseContent(supabase, fallback);
    return fallback;
  }

  try {
    const file = await readFile(contentPath, 'utf8');
    return JSON.parse(file) as SiteContent;
  } catch {
    return defaultContent as SiteContent;
  }
}

export async function saveSiteContent(content: SiteContent) {
  const supabase = getSupabaseConfig();
  if (supabase) {
    await saveSupabaseContent(supabase, content);
    return;
  }

  await writeFile(contentPath, `${JSON.stringify(content, null, 2)}\n`, 'utf8');
}

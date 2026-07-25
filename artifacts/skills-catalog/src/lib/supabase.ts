export const SUPABASE_URL = 'https://iobhvvjrssigmnfmjlvx.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlvYmh2dmpyc3NpZ21uZm1qbHZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYzNDE1ODIsImV4cCI6MjA5MTkxNzU4Mn0.ofXFDldhrCqHxa698LRZEWKf61XQdGeePopz5Tn2rR4';

export interface Skill {
  id: string;
  name: string;
  slug: string;
  description: string;
  author: string;
  author_avatar: string;
  github_url: string;
  skill0_url: string | null;
  files: Array<{ path: string; size?: number; type: 'file' | 'dir' }>;
  zip_path: string | null;
  zip_size: number | null;
  created_at: string;
  category: string;
  subcategory: string;
}

export async function fetchSkills({
  pageParam = 0,
  category = null,
  search = null,
}: {
  pageParam?: number;
  category?: string | null;
  search?: string | null;
}): Promise<{ data: Skill[]; nextOffset: number | null; count: number }> {
  const limit = 50;
  const offset = pageParam * limit;

  const url = new URL(`${SUPABASE_URL}/rest/v1/skills`);
  url.searchParams.set('select', '*');
  url.searchParams.set('limit', limit.toString());
  url.searchParams.set('offset', offset.toString());
  url.searchParams.set('order', 'created_at.desc');

  if (category && category !== 'All') {
    url.searchParams.set('category', `eq.${category}`);
  }

  if (search) {
    url.searchParams.set('name', `ilike.*${search}*`);
  }

  const response = await fetch(url.toString(), {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      // Optionally request exact count
      Prefer: 'count=exact',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch skills');
  }

  const data = await response.json();
  // Get count from Content-Range header: e.g. "0-49/1083"
  const contentRange = response.headers.get('Content-Range');
  let count = 0;
  if (contentRange) {
    const match = contentRange.match(/\/(\d+)/);
    if (match) {
      count = parseInt(match[1], 10);
    }
  }

  const hasMore = data.length === limit;
  return {
    data,
    nextOffset: hasMore ? pageParam + 1 : null,
    count,
  };
}

export async function fetchSkillBySlug(slug: string): Promise<Skill> {
  const url = new URL(`${SUPABASE_URL}/rest/v1/skills`);
  url.searchParams.set('select', '*');
  url.searchParams.set('slug', `eq.${slug}`);
  url.searchParams.set('limit', '1');

  const response = await fetch(url.toString(), {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch skill');
  }

  const data = await response.json();
  if (data.length === 0) {
    throw new Error('Skill not found');
  }

  return data[0];
}

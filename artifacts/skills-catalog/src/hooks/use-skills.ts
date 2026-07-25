import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { fetchSkills, fetchSkillBySlug } from '../lib/supabase';

export function useSkills({ category, search }: { category: string | null; search: string | null }) {
  return useInfiniteQuery({
    queryKey: ['skills', category, search],
    queryFn: ({ pageParam = 0 }) => fetchSkills({ pageParam, category, search }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextOffset,
  });
}

export function useSkill(slug: string) {
  return useQuery({
    queryKey: ['skill', slug],
    queryFn: () => fetchSkillBySlug(slug),
    enabled: !!slug,
  });
}

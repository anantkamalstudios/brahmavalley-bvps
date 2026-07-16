import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';

// Generic GET helper returning response.data.data.
const get = (url) => api.get(url).then((r) => r.data.data);

/** Navigation tree (groups → items). */
export function useNav() {
  return useQuery({ queryKey: ['public', 'nav'], queryFn: () => get('/public/nav') });
}

/** Global site settings map (contact, social, footer links, logos, general). */
export function useSettings() {
  return useQuery({ queryKey: ['public', 'settings'], queryFn: () => get('/public/settings') });
}

/** All hero sections as a { key: hero } map. */
export function useHeroes() {
  return useQuery({ queryKey: ['public', 'heroes'], queryFn: () => get('/public/heroes') });
}

/** A single hero by key (returns { title, subtitle, overlay, imageUrl }). */
export function useHero(key) {
  const { data, ...rest } = useHeroes();
  return { data: data?.[key], ...rest };
}

export function useLeadership(key) {
  return useQuery({
    queryKey: ['public', 'leadership', key],
    queryFn: () => get(`/public/leadership/${key}`),
    enabled: !!key,
  });
}

export function useStaff() {
  return useQuery({ queryKey: ['public', 'staff'], queryFn: () => get('/public/staff') });
}

export function useBoard() {
  return useQuery({ queryKey: ['public', 'board'], queryFn: () => get('/public/board') });
}

export function useCommittee(slug) {
  return useQuery({
    queryKey: ['public', 'committee', slug],
    queryFn: () => get(`/public/committees/${slug}`),
    enabled: !!slug,
  });
}

export function useEvent(slug) {
  return useQuery({
    queryKey: ['public', 'event', slug],
    queryFn: () => get(`/public/events/${slug}`),
    enabled: !!slug,
  });
}

export function usePage(slug) {
  return useQuery({
    queryKey: ['public', 'page', slug],
    queryFn: () => get(`/public/pages/${slug}`),
    enabled: !!slug,
  });
}

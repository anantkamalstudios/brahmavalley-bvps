import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api, errMessage } from '../../lib/api';

/** GET /admin/<resource> → array. */
export function useResourceList(resource, options = {}) {
  return useQuery({
    queryKey: ['admin', resource],
    queryFn: () => api.get(`/admin/${resource}`).then((r) => r.data.data),
    ...options,
  });
}

/** GET /admin/<resource>/<id> → object. */
export function useResourceItem(resource, id, options = {}) {
  return useQuery({
    queryKey: ['admin', resource, id],
    queryFn: () => api.get(`/admin/${resource}/${id}`).then((r) => r.data.data),
    enabled: !!id,
    ...options,
  });
}

/**
 * Fetch a resource list and return the single record whose `field === value`.
 * Lets page-centric editors target one record (by key/slug) without new
 * endpoints. Returns { record, list, isLoading, ... }.
 */
export function useRecordByKey(resource, field, value, options = {}) {
  const q = useResourceList(resource, options);
  const record = (q.data || []).find((r) => r[field] === value) || null;
  return { ...q, list: q.data, record };
}

/**
 * Create/update/delete mutations for a resource, with cache invalidation and
 * toast feedback. `label` is used in success/error toasts.
 */
export function useResourceMutations(resource, label = 'Item') {
  const qc = useQueryClient();
  const invalidate = () => qc.invalidateQueries({ queryKey: ['admin', resource] });

  const create = useMutation({
    mutationFn: (body) => api.post(`/admin/${resource}`, body).then((r) => r.data.data),
    onSuccess: () => { invalidate(); toast.success(`${label} created`); },
    onError: (e) => toast.error(errMessage(e)),
  });

  const update = useMutation({
    mutationFn: ({ id, body }) => api.put(`/admin/${resource}/${id}`, body).then((r) => r.data.data),
    onSuccess: () => { invalidate(); toast.success(`${label} updated`); },
    onError: (e) => toast.error(errMessage(e)),
  });

  const remove = useMutation({
    mutationFn: (id) => api.delete(`/admin/${resource}/${id}`),
    onSuccess: () => { invalidate(); toast.success(`${label} deleted`); },
    onError: (e) => toast.error(errMessage(e)),
  });

  return { create, update, remove, invalidate };
}

import { useNavigate } from '@tanstack/react-router';
import { documentsRoute } from '../router';

export const VALID_LIMITS = [5, 10, 25, 50] as const;

export function useDocumentParams() {
  const { page, limit, view_type: viewType } = documentsRoute.useSearch();
  const navigate = useNavigate();

  function setPage(p: number) {
    navigate({
      to: '/',
      search: (prev) => ({ page: p, limit: prev.limit ?? 10, view_type: prev.view_type ?? 'list' }),
      replace: true,
    });
  }

  function setLimit(l: number) {
    navigate({
      to: '/',
      search: (prev) => ({ page: 1, limit: l, view_type: prev.view_type ?? 'list' }),
      replace: true,
    });
  }

  function setViewType(v: 'list' | 'grid') {
    navigate({
      to: '/',
      search: (prev) => ({ page: prev.page ?? 1, limit: prev.limit ?? 10, view_type: v }),
      replace: true,
    });
  }

  return { page, limit, viewType, setPage, setLimit, setViewType, VALID_LIMITS };
}

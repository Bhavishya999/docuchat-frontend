import { useQuery } from '@tanstack/react-query';
import { fetchDocuments } from '../services/api';
import type { Pagination } from '../types/index';

const DEFAULT_PAGINATION: Pagination = { page: 1, limit: 10, total: 0, totalPages: 1 };

export function useDocuments(page: number, limit: number) {
  const {
    data,
    isLoading,   // true only on the very first fetch (no data yet + fetching)
    isPending,   // true while status === 'pending' (no cached data at all)
    isFetching,  // true during any fetch, including background refetches
    isError,
    isSuccess,
    error,
  } = useQuery({
    queryKey: ['documents', page, limit],
    queryFn: () => fetchDocuments(page, limit),
    staleTime: 30_000,
    placeholderData: (prev) => prev,
  });

  return {
    documents: data?.documents ?? [],
    pagination: data?.pagination ?? DEFAULT_PAGINATION,
    isLoading,
    isPending,
    isFetching,
    isError,
    isSuccess,
    error: error as Error | null,
    isEmpty: !isLoading && !isPending && (data?.documents.length ?? 0) === 0,
  };
}

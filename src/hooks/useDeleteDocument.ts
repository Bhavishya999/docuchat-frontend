import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteDocument } from '../services/api';

export function useDeleteDocument() {
  const queryClient = useQueryClient();

  const { mutate, variables, isPending, isError, error, isSuccess, reset } = useMutation({
    mutationFn: deleteDocument,
    onSuccess: () => {
      // exact: false invalidates all ['documents', ...] queries across pages
      queryClient.invalidateQueries({ queryKey: ['documents'], exact: false });
    },
  });

  return {
    remove: mutate,
    deletingId: isPending ? (variables ?? null) : null,
    isError,
    error: error as Error | null,
    isSuccess,
    isPending,
    variables,
    reset,
  };
}

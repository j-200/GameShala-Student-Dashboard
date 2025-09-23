import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

export function useProgress(studentId) {
  return useQuery({
    queryKey: ['/api/lesson-progress', studentId],
    enabled: !!studentId,
  });
}

export function useCreateProgress() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (progressData) => {
      const response = await apiRequest('POST', '/api/lesson-progress', progressData);
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/lesson-progress', data.studentId] });
    },
  });
}

export function useUpdateProgress() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, updates }) => {
      const response = await apiRequest('PATCH', `/api/lesson-progress/${id}`, updates);
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/lesson-progress', data.studentId] });
    },
  });
}
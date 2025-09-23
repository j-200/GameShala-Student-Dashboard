import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useProgress } from '@/context/ProgressContext';
import { apiRequest } from '@/lib/queryClient';

export function useBadges(studentId) {
  const { state } = useProgress();
  const effectiveStudentId = studentId || state.currentStudent?.id;

  // Get all available badges
  const { data: allBadges } = useQuery({
    queryKey: ['/api/badges'],
  });

  // Get student's earned badges
  const { data: earnedBadges } = useQuery({
    queryKey: ['/api/badges', effectiveStudentId],
    enabled: !!effectiveStudentId,
  });

  return {
    allBadges: allBadges || [],
    earnedBadges: earnedBadges || [],
    earnedBadgeIds: state.currentStudent?.badges || [],
  };
}

export function useAwardBadge() {
  const queryClient = useQueryClient();
  const { dispatch } = useProgress();
  
  return useMutation({
    mutationFn: async ({ studentId, badgeId }) => {
      const response = await apiRequest('POST', `/api/badges/${studentId}/award`, { badgeId });
      return response.json();
    },
    onSuccess: (data, variables) => {
      // Update local state
      dispatch({ type: 'ADD_BADGE', payload: variables.badgeId });
      
      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ['/api/badges', variables.studentId] });
    },
  });
}

export function checkBadgeEligibility(
  badgeCondition,
  studentStats
) {
  // Simple condition parser - in a real app, this would be more sophisticated
  if (badgeCondition.includes('lessons_completed >= 1')) {
    return studentStats.lessonsCompleted >= 1;
  }
  
  if (badgeCondition.includes('quiz_perfect_score >= 1')) {
    return studentStats.quizPerfectScores >= 1;
  }
  
  if (badgeCondition.includes('streak >= 7')) {
    return studentStats.streak >= 7;
  }
  
  if (badgeCondition.includes('streak >= 15')) {
    return studentStats.streak >= 15;
  }
  
  if (badgeCondition.includes('total_points >= 1000')) {
    return studentStats.totalPoints >= 1000;
  }
  
  if (badgeCondition.includes('matching_perfect >= 1')) {
    return studentStats.matchingPerfectScores >= 1;
  }
  
  return false;
}
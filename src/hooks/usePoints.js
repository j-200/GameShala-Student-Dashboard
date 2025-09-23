import { useProgress } from '@/context/ProgressContext';

export function usePoints() {
  const { state, dispatch } = useProgress();
  
  const addPoints = (points) => {
    dispatch({ type: 'UPDATE_POINTS', payload: points });
  };

  const getCurrentPoints = () => {
    return state.currentStudent?.points || 0;
  };

  const getPointsFromGameScore = (score, maxScore, basePoints = 100) => {
    const percentage = score / maxScore;
    return Math.floor(percentage * basePoints);
  };

  return {
    currentPoints: getCurrentPoints(),
    addPoints,
    getPointsFromGameScore,
  };
}
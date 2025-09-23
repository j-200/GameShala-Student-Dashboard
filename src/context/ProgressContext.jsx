import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { getFromStorage, saveToStorage } from '../utils/storage';

const initialState = {
  currentStudent: null,
  progress: [],
  gameScores: [],
  badges: [],
  isOffline: false,
};

function progressReducer(state, action) {
  switch (action.type) {
    case 'SET_STUDENT':
      return { ...state, currentStudent: action.payload };
    
    case 'UPDATE_POINTS':
      if (!state.currentStudent) return state;
      const updatedStudent = { 
        ...state.currentStudent, 
        points: state.currentStudent.points + action.payload,
        lastActive: new Date()
      };
      return { ...state, currentStudent: updatedStudent };
    
    case 'ADD_BADGE':
      if (!state.currentStudent) return state;
      const newBadges = [...state.currentStudent.badges];
      if (!newBadges.includes(action.payload)) {
        newBadges.push(action.payload);
      }
      return { 
        ...state, 
        currentStudent: { ...state.currentStudent, badges: newBadges },
        badges: [...state.badges, action.payload]
      };
    
    case 'UPDATE_STREAK':
      if (!state.currentStudent) return state;
      return { 
        ...state, 
        currentStudent: { ...state.currentStudent, streak: action.payload }
      };
    
    case 'ADD_PROGRESS':
      const existingProgressIndex = state.progress.findIndex(
        p => p.lessonId === action.payload.lessonId && p.subject === action.payload.subject
      );
      
      let newProgress;
      if (existingProgressIndex >= 0) {
        newProgress = [...state.progress];
        newProgress[existingProgressIndex] = action.payload;
      } else {
        newProgress = [...state.progress, action.payload];
      }
      
      return { ...state, progress: newProgress };
    
    case 'ADD_GAME_SCORE':
      return { ...state, gameScores: [...state.gameScores, action.payload] };
    
    case 'SET_OFFLINE':
      return { ...state, isOffline: action.payload };
    
    case 'LOAD_STATE':
      return { ...state, ...action.payload };
    
    default:
      return state;
  }
}

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [state, dispatch] = useReducer(progressReducer, initialState);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = getFromStorage('progressState');
    if (savedState) {
      dispatch({ type: 'LOAD_STATE', payload: savedState });
    }

    // Set up online/offline listeners
    const handleOnline = () => dispatch({ type: 'SET_OFFLINE', payload: false });
    const handleOffline = () => dispatch({ type: 'SET_OFFLINE', payload: true });

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Set initial online status
    dispatch({ type: 'SET_OFFLINE', payload: !navigator.onLine });

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    saveToStorage('progressState', state);
  }, [state]);

  return (
    <ProgressContext.Provider value={{ state, dispatch }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
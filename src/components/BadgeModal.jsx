import { useEffect, useState } from 'react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import ConfettiAnimation from './ConfettiAnimation';
import { Trophy, Star, Sparkles } from 'lucide-react';

export default function BadgeModal({ isOpen, onClose, badge }) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (isOpen && badge) {
      setShowConfetti(true);
      // Auto-close after 5 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, badge, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setShowConfetti(false);
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || !badge) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        data-testid="badge-modal-backdrop"
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="relative max-w-md w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-8 text-center shadow-xl">
          
          {/* Badge Icon */}
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mx-auto mb-6 animate-pulse">
            <Trophy className="h-12 w-12 text-white" />
          </div>
          
          {/* Badge Content */}
          <h3 className="text-2xl font-bold mb-2 text-blue-600 dark:text-blue-400">Achievement Unlocked!</h3>
          <h4 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">{badge.name}</h4>
          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            {badge.description}
          </p>
          
          {/* Points Earned */}
          {badge.points && (
            <Badge className="bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 mb-6">
              <Star className="mr-2 h-4 w-4" />
              +{badge.points} Points Earned
            </Badge>
          )}
          
          {/* Close Button */}
          <Button
            onClick={onClose}
            className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 py-3 font-semibold text-white hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            data-testid="badge-modal-close"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Awesome!
          </Button>
        </div>
      </div>

      {/* Confetti Animation */}
      {showConfetti && <ConfettiAnimation />}
    </>
  );
}
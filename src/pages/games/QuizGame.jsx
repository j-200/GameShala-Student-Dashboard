import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { useProgress } from '../../context/ProgressContext';
import BadgeModal from '../../components/BadgeModal';
import { X, Clock, Star, CheckCircle, XCircle, ArrowRight } from 'lucide-react';

// Mock quiz data outside component to prevent recreation on re-renders
const QUIZ_DATA = [
  {
    id: '1',
    question: 'Which of the following is NOT a state of matter?',
    options: ['Solid', 'Liquid', 'Gas', 'Energy'],
    correctAnswer: 3,
    explanation: 'Energy is not a state of matter. The three main states of matter are solid, liquid, and gas.',
    imageUrl: 'https://images.unsplash.com/photo-1629904853716-f0bc54eea481?ixlib=rb-4.0.3&w=400&h=300&fit=crop'
  },
  {
    id: '2',
    question: 'What happens to water molecules when water freezes?',
    options: ['They move faster', 'They move slower', 'They disappear', 'They become bigger'],
    correctAnswer: 1,
    explanation: 'When water freezes, the molecules slow down and arrange themselves in a fixed pattern, forming ice.',
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&w=400&h=300&fit=crop'
  },
  {
    id: '3',
    question: 'Which state of matter has a definite shape and volume?',
    options: ['Gas', 'Liquid', 'Solid', 'Plasma'],
    correctAnswer: 2,
    explanation: 'Solids have both definite shape and definite volume because their particles are tightly packed.',
    imageUrl: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&w=400&h=300&fit=crop'
  },
  {
    id: '4',
    question: 'What is the process called when a liquid changes to gas?',
    options: ['Condensation', 'Evaporation', 'Freezing', 'Melting'],
    correctAnswer: 1,
    explanation: 'Evaporation is the process where a liquid changes to gas, usually due to heat.',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&w=400&h=300&fit=crop'
  },
  {
    id: '5',
    question: 'At what temperature does water boil at sea level?',
    options: ['50°C', '75°C', '100°C', '125°C'],
    correctAnswer: 2,
    explanation: 'Water boils at 100°C (212°F) at sea level under standard atmospheric pressure.',
    imageUrl: 'https://images.unsplash.com/photo-1594736797933-d0beb7bea04a?ixlib=rb-4.0.3&w=400&h=300&fit=crop'
  }
];

export default function QuizGame() {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { dispatch } = useProgress();
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(60);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [earnedBadge, setEarnedBadge] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const totalQuestions = QUIZ_DATA.length;
  const currentQ = QUIZ_DATA[currentQuestion];

  // Timer effect
  useEffect(() => {
    if (gameCompleted || showResult || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining, gameCompleted, showResult]);

  const handleTimeUp = () => {
    if (!showResult) {
      setShowResult(true);
      // Auto-select no answer if time runs out
      setSelectedAnswer(-1);
    }
  };

  const handleAnswerSelect = async (answerIndex) => {
    if (selectedAnswer !== null || showResult || isLoading) return;
    
    setIsLoading(true);
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === currentQ.correctAnswer) {
      setScore(prev => prev + 1);
    }
    
    // Small delay to ensure smooth animation
    await new Promise(resolve => setTimeout(resolve, 300));
    setIsLoading(false);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setTimeRemaining(60);
    } else {
      completeQuiz();
    }
  };

  const completeQuiz = () => {
    setGameCompleted(true);
    
    const finalScore = selectedAnswer === currentQ.correctAnswer ? score + 1 : score;
    const percentage = (finalScore / totalQuestions) * 100;
    
    // Update progress context
    try {
      dispatch({
        type: 'ADD_GAME_SCORE',
        payload: {
          gameId: lessonId || 'matter-quiz',
          gameType: 'quiz',
          score: finalScore,
          maxScore: totalQuestions,
          timeTaken: (totalQuestions * 60) - timeRemaining,
          playedAt: new Date().toISOString()
        }
      });

      // Award points
      const pointsEarned = Math.floor(percentage);
      dispatch({ type: 'UPDATE_POINTS', payload: pointsEarned });

      // Check for badge achievements
      if (percentage === 100) {
        const badge = {
          id: 'quiz-master',
          name: 'Quiz Master',
          description: 'Scored 100% on a quiz!',
          icon: 'fas fa-trophy',
          points: 50
        };
        dispatch({ type: 'ADD_BADGE', payload: badge.id });
        setEarnedBadge(badge);
        setShowBadgeModal(true);
      }
    } catch (error) {
      console.error('Error updating progress:', error);
    }
  };

  const handleClose = () => {
    navigate('/subjects/cbse/6');
  };

  const handleRetryQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setTimeRemaining(60);
    setGameCompleted(false);
    setEarnedBadge(null);
    setShowBadgeModal(false);
  };

  const getOptionColor = (index) => {
    if (!showResult) {
      return selectedAnswer === index 
        ? 'border-primary bg-primary/5' 
        : 'border-border hover:border-primary hover:bg-primary/5';
    }
    
    if (index === currentQ.correctAnswer) {
      return 'border-green-400 bg-green-400/10';
    }
    
    if (selectedAnswer === index && index !== currentQ.correctAnswer) {
      return 'border-red-400 bg-red-400/10';
    }
    
    return 'border-border opacity-50';
  };

  const getOptionIcon = (index) => {
    if (!showResult) return null;
    
    if (index === currentQ.correctAnswer) {
      return <CheckCircle className="h-5 w-5 text-green-400" />;
    }
    
    if (selectedAnswer === index && index !== currentQ.correctAnswer) {
      return <XCircle className="h-5 w-5 text-red-400" />;
    }
    
    return null;
  };

  // Error boundary - if no questions available
  if (!QUIZ_DATA.length) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <XCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Quiz Unavailable</h2>
            <p className="text-muted-foreground mb-4">No questions available for this quiz.</p>
            <Button onClick={handleClose}>Return to Learning</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (gameCompleted) {
    const finalScore = selectedAnswer === currentQ.correctAnswer ? score + 1 : score;
    const percentage = (finalScore / totalQuestions) * 100;
    
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4">
                <Star className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>
              <p className="text-muted-foreground">Great job on completing the Matter Quiz Challenge</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <div className="text-2xl font-bold text-primary">{finalScore}/{totalQuestions}</div>
                <div className="text-sm text-muted-foreground">Correct Answers</div>
              </div>
              <div className="p-4 rounded-lg bg-green-400/10 border border-green-400/20">
                <div className="text-2xl font-bold text-green-400">{percentage.toFixed(0)}%</div>
                <div className="text-sm text-muted-foreground">Final Score</div>
              </div>
            </div>

            {percentage >= 80 ? (
              <Badge className="bg-green-400/10 text-green-400 border-green-400/20 mb-6">
                <Star className="mr-2 h-4 w-4" />
                Excellent Performance!
              </Badge>
            ) : percentage >= 60 ? (
              <Badge className="bg-yellow-400/10 text-yellow-400 border-yellow-400/20 mb-6">
                <Star className="mr-2 h-4 w-4" />
                Good Job!
              </Badge>
            ) : (
              <Badge className="bg-orange-400/10 text-orange-400 border-orange-400/20 mb-6">
                <Star className="mr-2 h-4 w-4" />
                Keep Practicing!
              </Badge>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="outline"
                onClick={handleRetryQuiz}
                className="flex-1"
                data-testid="retry-quiz"
              >
                Try Again
              </Button>
              <Button
                onClick={handleClose}
                className="flex-1 bg-gradient-to-r from-primary to-accent"
                data-testid="continue-learning"
              >
                Continue Learning
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <BadgeModal
          isOpen={showBadgeModal}
          onClose={() => setShowBadgeModal(false)}
          badge={earnedBadge}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Quiz Header */}
      <div className="flex items-center justify-between border-b border-border bg-card/50 p-4">
        <div className="flex items-center space-x-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleClose}
            data-testid="close-quiz"
          >
            <X className="h-4 w-4" />
          </Button>
          <div>
            <h3 className="font-semibold">Matter Quiz Challenge</h3>
            <p className="text-sm text-muted-foreground">
              Question {currentQuestion + 1} of {totalQuestions}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-primary" />
            <span className={`font-mono text-lg font-bold ${timeRemaining <= 10 ? 'text-red-400' : 'text-primary'}`}>
              0:{timeRemaining.toString().padStart(2, '0')}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Star className="h-4 w-4 text-yellow-400" />
            <span className="font-bold text-yellow-400">{score * 20}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <Progress value={((currentQuestion + 1) / totalQuestions) * 100} className="h-2" />

      {/* Quiz Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          {/* Question */}
          <div className="text-center mb-8">
            <Badge className="bg-primary/10 border border-primary/20 text-primary mb-6">
              <i className="fas fa-question-circle mr-2"></i>
              Multiple Choice
            </Badge>
            
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              {currentQ.question}
            </h2>
            
            {currentQ.imageUrl && (
              <div className="relative mx-auto w-64 h-48 rounded-xl overflow-hidden mb-6">
                <img
                  src={currentQ.imageUrl}
                  alt="Question illustration"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback if image fails to load
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          {/* Answer Options */}
          <div className="grid gap-4 mb-8">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showResult || isLoading}
                className={`relative rounded-xl border-2 p-4 text-left transition-all duration-300 disabled:cursor-not-allowed ${getOptionColor(index)}`}
                data-testid={`answer-option-${index}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full font-bold transition-colors ${
                      showResult && index === currentQ.correctAnswer
                        ? 'bg-green-400 text-white'
                        : showResult && selectedAnswer === index && index !== currentQ.correctAnswer
                        ? 'bg-red-400 text-white'
                        : selectedAnswer === index
                        ? 'bg-primary text-white'
                        : 'bg-primary/10 text-primary'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="font-medium">{option}</span>
                  </div>
                  {getOptionIcon(index)}
                </div>
              </button>
            ))}
          </div>

          {/* Explanation */}
          {showResult && (
            <Card className="mb-6 animate-in slide-in-from-bottom-4 duration-300">
              <CardContent className="p-4">
                <h4 className="font-semibold mb-2 text-primary">Explanation:</h4>
                <p className="text-muted-foreground">{currentQ.explanation}</p>
              </CardContent>
            </Card>
          )}

          {/* Next Button */}
          {showResult && (
            <div className="text-center">
              <Button
                onClick={handleNextQuestion}
                disabled={isLoading}
                className="rounded-xl bg-gradient-to-r from-primary to-accent px-8 py-3 font-semibold text-white hover:shadow-lg hover:scale-105 transition-all duration-300 disabled:opacity-50"
                data-testid="next-question"
              >
                {currentQuestion < totalQuestions - 1 ? (
                  <>
                    <ArrowRight className="mr-2 h-4 w-4" />
                    Next Question
                  </>
                ) : (
                  <>
                    <Star className="mr-2 h-4 w-4" />
                    Complete Quiz
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
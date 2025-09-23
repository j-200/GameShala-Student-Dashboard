import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { useProgress } from '../../context/ProgressContext';
import BadgeModal from '../../components/BadgeModal';
import { X, Target, Star, RotateCcw, CheckCircle, ArrowRight, GripVertical } from 'lucide-react';

export default function MatchingGame() {
  const params = useParams();
  const navigate = useNavigate();
  const { dispatch } = useProgress();
  const lessonId = params.lessonId;

  const [draggedItem, setDraggedItem] = useState(null);
  const [matches, setMatches] = useState({});
  const [gameCompleted, setGameCompleted] = useState(false);
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [earnedBadge, setEarnedBadge] = useState(null);

  // Game data
  const substances = [
    {
      id: 'ice',
      substance: 'Ice',
      state: 'solid',
      description: 'Frozen water',
      icon: '❄️',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'water',
      substance: 'Water',
      state: 'liquid',
      description: 'H₂O liquid',
      icon: '💧',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      id: 'steam',
      substance: 'Steam',
      state: 'gas',
      description: 'Water vapor',
      icon: '☁️',
      color: 'from-gray-400 to-gray-500'
    },
    {
      id: 'oxygen',
      substance: 'Oxygen',
      state: 'gas',
      description: 'O₂ gas',
      icon: '💨',
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 'rock',
      substance: 'Rock',
      state: 'solid',
      description: 'Solid mineral',
      icon: '🪨',
      color: 'from-gray-600 to-gray-700'
    },
    {
      id: 'milk',
      substance: 'Milk',
      state: 'liquid',
      description: 'Dairy liquid',
      icon: '🥛',
      color: 'from-yellow-300 to-yellow-400'
    }
  ];

  const dropZones = [
    {
      id: 'solid',
      name: 'SOLID',
      description: 'Fixed shape & volume',
      icon: '🪨',
      matches: ['ice', 'rock']
    },
    {
      id: 'liquid',
      name: 'LIQUID',
      description: 'Fixed volume, takes shape',
      icon: '💧',
      matches: ['water', 'milk']
    },
    {
      id: 'gas',
      name: 'GAS',
      description: 'Fills container completely',
      icon: '☁️',
      matches: ['steam', 'oxygen']
    }
  ];

  const unplacedSubstances = substances.filter(substance => 
    !Object.values(matches).includes(substance.id)
  );

  const correctMatches = Object.entries(matches).filter(([zone, substance]) => {
    const dropZone = dropZones.find(dz => dz.id === zone);
    return dropZone?.matches.includes(substance);
  }).length;

  const totalPairs = substances.length;

  const handleDragStart = (substanceId) => {
    setDraggedItem(substanceId);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const handleDrop = (zoneId) => {
    if (draggedItem) {
      setMatches(prev => {
        // Remove substance from any previous zone
        const newMatches = { ...prev };
        Object.keys(newMatches).forEach(key => {
          if (newMatches[key] === draggedItem) {
            delete newMatches[key];
          }
        });
        
        // Add to new zone
        newMatches[zoneId] = draggedItem;
        return newMatches;
      });
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleReset = () => {
    setMatches({});
    setGameCompleted(false);
  };

  const handleCheckAnswers = () => {
    const correctCount = Object.entries(matches).filter(([zone, substance]) => {
      const dropZone = dropZones.find(dz => dz.id === zone);
      return dropZone?.matches.includes(substance);
    }).length;

    const percentage = (correctCount / totalPairs) * 100;
    
    setGameCompleted(true);

    // Update progress context
    dispatch({
      type: 'ADD_GAME_SCORE',
      payload: {
        gameId: lessonId || 'matter-matching',
        gameType: 'matching',
        score: correctCount,
        maxScore: totalPairs,
        timeTaken: 0, // Not tracking time for matching game
        playedAt: new Date()
      }
    });

    // Award points
    const pointsEarned = correctCount * 15;
    dispatch({ type: 'UPDATE_POINTS', payload: pointsEarned });

    // Check for badge achievements
    if (percentage === 100) {
      const badge = {
        id: 'matching-master',
        name: 'Matching Master',
        description: 'Perfect score on matching game!',
        icon: '🏆',
        points: 75
      };
      dispatch({ type: 'ADD_BADGE', payload: badge.id });
      setEarnedBadge(badge);
      setShowBadgeModal(true);
    }
  };

  const handleClose = () => {
    navigate('/subjects/cbse/6');
  };

  const getSubstanceById = (id) => {
    return substances.find(s => s.id === id);
  };

  const isCorrectMatch = (zoneId, substanceId) => {
    const zone = dropZones.find(z => z.id === zoneId);
    return zone?.matches.includes(substanceId);
  };

  if (gameCompleted) {
    const percentage = (correctMatches / totalPairs) * 100;
    
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-red-500 mx-auto mb-4">
                <Target className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-2">Matching Complete!</h2>
              <p className="text-muted-foreground">Great job on the States of Matter matching game</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-lg bg-orange-400/10 border border-orange-400/20">
                <div className="text-2xl font-bold text-orange-400">{correctMatches}/{totalPairs}</div>
                <div className="text-sm text-muted-foreground">Correct Matches</div>
              </div>
              <div className="p-4 rounded-lg bg-green-400/10 border border-green-400/20">
                <div className="text-2xl font-bold text-green-400">{percentage.toFixed(0)}%</div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </div>
            </div>

            {percentage >= 80 && (
              <Badge className="bg-orange-400/10 text-orange-400 border-orange-400/20 mb-6">
                <Target className="mr-2 h-4 w-4" />
                Excellent Matching!
              </Badge>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="outline"
                onClick={handleReset}
                className="flex-1"
                data-testid="retry-matching"
              >
                Try Again
              </Button>
              <Button
                onClick={handleClose}
                className="flex-1 bg-gradient-to-r from-orange-400 to-red-500"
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
      {/* Game Header */}
      <div className="flex items-center justify-between border-b border-border bg-card/50 p-4">
        <div className="flex items-center space-x-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleClose}
            data-testid="close-matching"
          >
            <X className="h-4 w-4" />
          </Button>
          <div>
            <h3 className="font-semibold">States of Matter Match</h3>
            <p className="text-sm text-muted-foreground">
              Match {totalPairs} pairs - {totalPairs - Object.keys(matches).length} remaining
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Target className="h-4 w-4 text-orange-400" />
            <span className="font-bold text-orange-400">{correctMatches}/{totalPairs}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Star className="h-4 w-4 text-yellow-400" />
            <span className="font-bold text-yellow-400">{correctMatches * 15}</span>
          </div>
        </div>
      </div>

      {/* Game Content */}
      <div className="flex-1 p-6 overflow-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">Match the Substance to Its State</h2>
            <p className="text-muted-foreground">Drag items from the left to match with states on the right</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Substances (Left Column) */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-center mb-4 text-primary">Substances</h3>
              
              {unplacedSubstances.map((substance) => (
                <div
                  key={substance.id}
                  draggable
                  onDragStart={() => handleDragStart(substance.id)}
                  onDragEnd={handleDragEnd}
                  className={`group cursor-move rounded-xl bg-gradient-to-r ${substance.color} p-4 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300`}
                  data-testid={`substance-${substance.id}`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{substance.icon}</span>
                    <div>
                      <div className="font-semibold text-white">{substance.substance}</div>
                      <div className="text-white/80 text-sm">{substance.description}</div>
                    </div>
                    <GripVertical className="text-white/60 ml-auto group-hover:text-white transition-colors" />
                  </div>
                </div>
              ))}
            </div>

            {/* States (Right Column) */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-center mb-4 text-orange-400">States of Matter</h3>
              
              {dropZones.map((zone) => {
                const matchedSubstance = matches[zone.id] ? getSubstanceById(matches[zone.id]) : null;
                const isCorrect = matchedSubstance ? isCorrectMatch(zone.id, matchedSubstance.id) : false;
                
                return (
                  <div
                    key={zone.id}
                    onDrop={() => handleDrop(zone.id)}
                    onDragOver={handleDragOver}
                    className={`min-h-24 rounded-xl border-2 border-dashed p-4 transition-all duration-300 ${
                      draggedItem ? 'border-orange-400 bg-orange-400/20' : 'border-orange-400 bg-orange-400/10 hover:bg-orange-400/20'
                    }`}
                    data-testid={`drop-zone-${zone.id}`}
                  >
                    <div className="text-center">
                      <span className="text-2xl mb-2">{zone.icon}</span>
                      <div className="font-semibold text-orange-400">{zone.name}</div>
                      <div className="text-sm text-muted-foreground">{zone.description}</div>
                      
                      {matchedSubstance && (
                        <div className={`mt-3 rounded-lg p-2 border ${
                          isCorrect 
                            ? 'bg-green-400/20 border-green-400/50' 
                            : 'bg-red-400/20 border-red-400/50'
                        }`}>
                          <div className="flex items-center space-x-2">
                            <span className={`text-lg ${
                              isCorrect ? 'text-green-400' : 'text-red-400'
                            }`}>
                              {matchedSubstance.icon}
                            </span>
                            <span className={`text-sm font-medium ${
                              isCorrect ? 'text-green-400' : 'text-red-400'
                            }`}>
                              {matchedSubstance.substance}
                            </span>
                            {isCorrect && <CheckCircle className="h-4 w-4 text-green-400 ml-auto" />}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Game Controls */}
          <div className="text-center mt-8">
            <Button
              variant="outline"
              onClick={handleReset}
              className="mr-4"
              data-testid="reset-game"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>
            <Button
              onClick={handleCheckAnswers}
              disabled={Object.keys(matches).length !== totalPairs}
              className="bg-gradient-to-r from-orange-400 to-red-500 hover:shadow-lg hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="check-answers"
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Check Answers
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
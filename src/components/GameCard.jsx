import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Link } from 'wouter';
import { Clock, Star, Trophy, Play, Check, Lock, ArrowRight } from 'lucide-react';

export default function GameCard({
  id,
  title,
  description,
  type,
  duration,
  points,
  status,
  difficulty,
  score,
  imageUrl,
  subject,
}) {
  const typeConfig = {
    concept: {
      icon: 'fas fa-book-open',
      color: 'from-green-400 to-blue-500',
      badge: 'Concept',
      bgColor: 'from-green-400/20 to-blue-500/20',
    },
    quiz: {
      icon: 'fas fa-gamepad',
      color: 'from-primary to-accent',
      badge: 'Quiz Game',
      bgColor: 'from-primary/20 to-accent/20',
    },
    matching: {
      icon: 'fas fa-puzzle-piece',
      color: 'from-orange-400 to-red-500',
      badge: 'Matching',
      bgColor: 'from-orange-400/20 to-red-500/20',
    },
    video: {
      icon: 'fas fa-video',
      color: 'from-gray-500 to-gray-600',
      badge: 'Video Lesson',
      bgColor: 'from-gray-500/20 to-gray-600/20',
    },
  };

  const config = typeConfig[type];
  const isLocked = status === 'locked';
  const isCompleted = status === 'completed';

  const getGameUrl = () => {
    if (type === 'quiz') return `/games/quiz/${id}`;
    if (type === 'matching') return `/games/matching/${id}`;
    return '#';
  };

  return (
    <Card 
      className={`group relative overflow-hidden bg-gradient-to-br from-card to-secondary border border-border transition-all duration-500 ${
        !isLocked ? 'hover:scale-105 hover:shadow-2xl cursor-pointer' : 'opacity-60'
      } ${isCompleted ? 'hover:border-green-400/50' : !isLocked ? 'hover:border-primary/50 hover:border-orange-400/50' : ''}`}
      data-testid={`game-card-${id}`}
    >
      <CardContent className="p-0">
        {/* Status Badge */}
        <div className="absolute top-4 right-4 z-10">
          <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
            isCompleted 
              ? 'bg-green-400 text-white' 
              : isLocked 
                ? 'bg-gray-500' 
                : 'bg-gradient-to-r ' + config.color + ' animate-pulse-glow'
          }`}>
            {isCompleted ? (
              <Check className="h-4 w-4" />
            ) : isLocked ? (
              <Lock className="h-4 w-4 text-white" />
            ) : (
              <Play className="h-4 w-4 text-white" />
            )}
          </div>
        </div>

        {/* Lesson Image */}
        <div className={`relative h-48 ${isLocked ? 'bg-gradient-to-br from-gray-500/20 to-gray-600/20 backdrop-blur-sm' : config.bgColor}`}>
          {imageUrl && !isLocked ? (
            <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
          ) : (
            <div className={`w-full h-full ${isLocked ? 'bg-gray-500/30' : ''}`}></div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent"></div>
          
          {/* Type Badge */}
          <div className="absolute bottom-4 left-4">
            <Badge 
              className={`${isLocked ? 'bg-gray-500/90' : 'bg-gradient-to-r ' + config.color + '/90'} text-white`}
            >
              <i className={`${config.icon} mr-2`}></i>
              {config.badge}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className={`text-xl font-bold mb-3 transition-colors ${
            !isLocked && !isCompleted ? 'group-hover:text-primary group-hover:text-orange-400' : ''
          } ${isCompleted ? 'group-hover:text-green-400' : ''}`}>
            {title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
            {isLocked ? 'Unlock this lesson by completing previous lessons' : description}
          </p>

          {/* Lesson Stats */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <span>
                <Clock className="inline h-3 w-3 mr-1" />
                {duration} min
              </span>
              <span>
                <Trophy className="inline h-3 w-3 mr-1" />
                +{points} pts
              </span>
            </div>
            <div className="flex items-center space-x-1">
              {isCompleted && score ? (
                <>
                  {[...Array(3)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor((score / 100) * 3) ? 'text-yellow-400 fill-current' : 'text-gray-400'
                      }`}
                    />
                  ))}
                </>
              ) : isLocked ? (
                <Lock className="h-4 w-4 text-gray-500" />
              ) : (
                <>
                  {[...Array(3)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-gray-400" />
                  ))}
                </>
              )}
            </div>
          </div>

          {/* Action Button */}
          {isLocked ? (
            <Button disabled className="w-full rounded-xl bg-gray-500 py-3 text-sm font-semibold text-white cursor-not-allowed">
              <Lock className="mr-2 h-4 w-4" />
              Complete Previous Lessons
            </Button>
          ) : (
            <Link href={getGameUrl()}>
              <Button
                className={`w-full rounded-xl bg-gradient-to-r ${config.color} py-3 text-sm font-semibold text-white hover:shadow-lg transition-all duration-300 group-hover:scale-105`}
                data-testid={`start-${type}-${id}`}
              >
                {isCompleted ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Completed - Review
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    Start {config.badge}
                  </>
                )}
              </Button>
            </Link>
          )}
        </div>

        {/* Hover Effect */}
        {!isLocked && (
          <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${config.color}/5 opacity-0 group-hover:opacity-100 transition-all duration-500`}></div>
        )}
      </CardContent>
    </Card>
  );
}
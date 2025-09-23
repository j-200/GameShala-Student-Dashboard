import Header from '../components/Header';
import ProgressBar from '../components/ProgressBar';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useProgress } from '../context/ProgressContext';
import { Link } from 'wouter';
import { 
  Trophy, 
  Medal, 
  Flame, 
  BookOpen, 
  Calculator, 
  Atom, 
  Laptop, 
  Play,
  Check,
  Book
} from 'lucide-react';

export default function Dashboard() {
  const { state } = useProgress();

  // Mock data - in real app, this would come from state/API
  const stats = {
    totalPoints: 1250,
    badges: 8,
    streak: 12,
    lessonsCompleted: 15
  };

  const subjects = [
    {
      name: 'Mathematics',
      icon: Calculator,
      completed: 8,
      total: 20,
      progress: 40,
      color: 'blue'
    },
    {
      name: 'Science',
      icon: Atom,
      completed: 3,
      total: 12,
      progress: 25,
      color: 'green'
    },
    {
      name: 'Computer Science',
      icon: Laptop,
      completed: 4,
      total: 15,
      progress: 27,
      color: 'primary'
    }
  ];

  const recentBadges = [
    {
      id: 'quiz-master',
      name: 'First Quiz Master',
      description: 'Scored 100% on first quiz',
      icon: Medal,
      color: 'text-green-400 bg-green-400/20 border-green-400/20'
    },
    {
      id: 'week-warrior',
      name: 'Week Warrior',
      description: '7-day learning streak',
      icon: Flame,
      color: 'text-accent bg-accent/20 border-accent/20'
    },
    {
      id: 'point-collector',
      name: 'Point Collector',
      description: 'Earned 1000+ points',
      icon: Trophy,
      color: 'text-primary bg-primary/20 border-primary/20'
    }
  ];

  const recentActivity = [
    {
      action: 'Completed "Matter Quiz Challenge"',
      time: '2 hours ago',
      icon: Check,
      color: 'text-green-400'
    },
    {
      action: 'Earned "First Quiz Master" badge',
      time: '2 hours ago',
      icon: Trophy,
      color: 'text-primary'
    },
    {
      action: 'Started "Introduction to Matter"',
      time: 'Yesterday',
      icon: Book,
      color: 'text-accent'
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="pt-8 pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Dashboard Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Your Learning{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Dashboard
                </span>
              </h2>
              <p className="text-muted-foreground">
                Welcome back! You're doing amazing! 🌟
              </p>
            </div>
            
            <div className="mt-6 lg:mt-0">
              <Link href="/subjects/cbse/6">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-all duration-300"
                  data-testid="continue-learning"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Continue Learning
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 mx-auto mb-4">
                  <Trophy className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stats.totalPoints}</div>
                <div className="text-sm text-muted-foreground">Total Points</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-green-400/10 to-green-400/5 border-green-400/20">
              <CardContent className="p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-400/20 mx-auto mb-4">
                  <Medal className="h-6 w-6 text-green-400" />
                </div>
                <div className="text-3xl font-bold text-green-400 mb-2">{stats.badges}</div>
                <div className="text-sm text-muted-foreground">Badges Earned</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <CardContent className="p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 mx-auto mb-4">
                  <Flame className="h-6 w-6 text-accent" />
                </div>
                <div className="text-3xl font-bold text-accent mb-2">{stats.streak}</div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-yellow-400/10 to-yellow-400/5 border-yellow-400/20">
              <CardContent className="p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400/20 mx-auto mb-4">
                  <BookOpen className="h-6 w-6 text-yellow-400" />
                </div>
                <div className="text-3xl font-bold text-yellow-400 mb-2">{stats.lessonsCompleted}</div>
                <div className="text-sm text-muted-foreground">Lessons Done</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Progress Overview */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Subject Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {subjects.map((subject) => {
                      const Icon = subject.icon;
                      return (
                        <div key={subject.name}>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                                subject.color === 'blue' ? 'bg-blue-500/20' :
                                subject.color === 'green' ? 'bg-green-500/20' :
                                'bg-primary/20'
                              }`}>
                                <Icon className={`h-5 w-5 ${
                                  subject.color === 'blue' ? 'text-blue-500' :
                                  subject.color === 'green' ? 'text-green-500' :
                                  'text-primary'
                                }`} />
                              </div>
                              <div>
                                <div className="font-medium">{subject.name}</div>
                                <div className="text-sm text-muted-foreground">
                                  {subject.completed} of {subject.total} lessons
                                </div>
                              </div>
                            </div>
                            <div className={`text-sm font-medium ${
                              subject.color === 'blue' ? 'text-blue-500' :
                              subject.color === 'green' ? 'text-green-500' :
                              'text-primary'
                            }`}>
                              {subject.progress}%
                            </div>
                          </div>
                          <ProgressBar
                            current={subject.completed}
                            total={subject.total}
                            showPercentage={false}
                            color={subject.color}
                          />
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Badges & Activity */}
            <div className="space-y-8">
              {/* Recent Badges */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentBadges.map((badge) => {
                      const Icon = badge.icon;
                      return (
                        <div
                          key={badge.id}
                          className={`flex items-center space-x-3 p-3 rounded-lg border ${badge.color}`}
                        >
                          <div className="flex h-12 w-12 items-center justify-center rounded-full">
                            <Icon className="h-6 w-6" />
                          </div>
                          <div className="flex-1">
                            <div className="font-medium">{badge.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {badge.description}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Activity Feed */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-sm">
                    {recentActivity.map((activity, index) => {
                      const Icon = activity.icon;
                      return (
                        <div key={index} className="flex items-start space-x-3">
                          <div className={`flex h-8 w-8 items-center justify-center rounded-full bg-opacity-20 mt-1 ${
                            activity.color.includes('green') ? 'bg-green-400/20' :
                            activity.color.includes('primary') ? 'bg-primary/20' :
                            'bg-accent/20'
                          }`}>
                            <Icon className={`h-4 w-4 ${activity.color}`} />
                          </div>
                          <div className="flex-1">
                            <div>{activity.action}</div>
                            <div className="text-muted-foreground text-xs">{activity.time}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
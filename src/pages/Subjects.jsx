import { useParams } from 'wouter';
import { Link } from 'wouter';
import Header from '../components/Header';
import GameCard from '../components/GameCard';
import ProgressBar from '../components/ProgressBar';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ChevronRight, Atom, Trophy, Flame, Star } from 'lucide-react';
import { useEffect, useState } from 'react';

const Subjects = () => {
  const params = useParams();
  const { board, grade } = params;
  const [isLoading, setIsLoading] = useState(true);

  // Simulate API loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // Mock subject data with board and grade integration
  const subjectData = {
    name: 'Science',
    icon: '🧪',
    color: 'from-green-500 to-blue-600',
    totalLessons: 12,
    completedLessons: 3,
    progress: 25
  };

  const lessons = [
    {
      id: 'matter-intro',
      title: 'Introduction to Matter',
      description: 'Learn about the three states of matter and their properties through interactive demonstrations',
      type: 'concept',
      duration: 15,
      points: 50,
      status: 'completed',
      difficulty: 'easy',
      score: 95,
      imageUrl: 'https://images.unsplash.com/photo-1554475901-4538ddfbccc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
      subject: 'science'
    },
    {
      id: 'matter-quiz',
      title: 'Matter Quiz Challenge',
      description: 'Test your knowledge with this interactive quiz about states of matter and molecular behavior',
      type: 'quiz',
      duration: 10,
      points: 100,
      status: 'available',
      difficulty: 'medium',
      imageUrl: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
      subject: 'science'
    },
    {
      id: 'matter-matching',
      title: 'States of Matter Match',
      description: 'Drag and drop to match different substances with their correct states of matter',
      type: 'matching',
      duration: 8,
      points: 75,
      status: 'available',
      difficulty: 'easy',
      imageUrl: 'https://images.unsplash.com/photo-1591267990532-e5bdb1b0ceb8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
      subject: 'science'
    },
    {
      id: 'chemical-reactions',
      title: 'Chemical Reactions',
      description: 'Explore how different elements interact and form new substances',
      type: 'concept',
      duration: 18,
      points: 120,
      status: 'available',
      difficulty: 'medium',
      imageUrl: 'https://images.unsplash.com/photo-1532188369-5d4eb4a3d41b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
      subject: 'science'
    },
    {
      id: 'periodic-table',
      title: 'Periodic Table Explorer',
      description: 'Interactive exploration of elements and their properties',
      type: 'matching',
      duration: 12,
      points: 90,
      status: 'available',
      difficulty: 'medium',
      imageUrl: 'https://images.unsplash.com/photo-1588891593417-8ddc7a6d7c83?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
      subject: 'science'
    },
    {
      id: 'advanced-properties',
      title: 'Advanced Properties',
      description: 'Unlock this lesson by completing the quiz with 80% score',
      type: 'video',
      duration: 20,
      points: 150,
      status: 'locked',
      difficulty: 'hard',
      subject: 'science'
    }
  ];

  // Stats data
  const stats = [
    { value: 750, label: 'Points', icon: Trophy, color: 'text-blue-500' },
    { value: 5, label: 'Badges', icon: Star, color: 'text-yellow-500' },
    { value: 7, label: 'Streak', icon: Flame, color: 'text-orange-500' },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 text-foreground">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
            <Link href="/">
              <span className="hover:text-primary transition-colors cursor-pointer font-medium">Home</span>
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/classes">
              <span className="hover:text-primary transition-colors cursor-pointer font-medium">Classes</span>
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-semibold">
              {board ? `${board} Board - ` : ''}Class {grade} - {subjectData.name}
            </span>
          </nav>

          {/* Subject Header */}
          <div className="text-center mb-16">
            <Badge variant="secondary" className="bg-white/80 backdrop-blur-sm border border-primary/20 text-primary px-4 py-2 mb-6 shadow-sm hover:bg-white/90 transition-all">
              <Atom className="h-4 w-4 mr-2" />
              {board ? `${board} Board - ` : ''}Class {grade} - {subjectData.name}
            </Badge>
            
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Master {subjectData.name}
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore the wonders of {subjectData.name.toLowerCase()} through interactive games, 
              experiments, and challenges designed for Class {grade} students
            </p>
          </div>

          {/* Progress Overview */}
          <Card className="mb-16 bg-white/80 backdrop-blur-sm border border-gray-200/60 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row items-center justify-between mb-8">
                <div className="text-center lg:text-left mb-6 lg:mb-0">
                  <h2 className="text-2xl font-bold mb-3">Your Learning Journey</h2>
                  <p className="text-muted-foreground text-lg">
                    {subjectData.completedLessons} of {subjectData.totalLessons} lessons completed
                    <span className="mx-2">•</span>
                    {Math.round(subjectData.progress)}% progress
                  </p>
                </div>
                
                <div className="flex items-center space-x-8">
                  {stats.map((stat, index) => (
                    <div key={stat.label} className="text-center group hover:scale-105 transition-transform">
                      <div className="flex items-center justify-center space-x-2">
                        <stat.icon className={`h-6 w-6 ${stat.color} group-hover:scale-110 transition-transform`} />
                        <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                      </div>
                      <div className="text-xs text-muted-foreground font-medium mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <ProgressBar
                current={subjectData.completedLessons}
                total={subjectData.totalLessons}
                label={`${subjectData.progress}% Complete`}
                color="gradient"
                size="lg"
                showAnimation
              />
            </CardContent>
          </Card>

          {/* Lessons Grid */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Available Lessons</h2>
              <div className="text-sm text-muted-foreground">
                <span className="font-semibold text-primary">
                  {lessons.filter(l => l.status === 'completed').length}
                </span> completed •{' '}
                <span className="font-semibold text-green-600">
                  {lessons.filter(l => l.status === 'available').length}
                </span> available •{' '}
                <span className="font-semibold text-gray-400">
                  {lessons.filter(l => l.status === 'locked').length}
                </span> locked
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
              {lessons.map((lesson, index) => (
                <GameCard
                  key={lesson.id}
                  {...lesson}
                  className="hover:scale-105 transition-transform duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                />
              ))}
            </div>
          </section>

          {/* Motivation Section */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200/50">
            <CardContent className="p-8 text-center">
              <Trophy className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Keep Going!</h3>
              <p className="text-muted-foreground text-lg">
                Complete 3 more lessons to unlock the <span className="font-semibold text-primary">Science Explorer</span> badge
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Subjects;
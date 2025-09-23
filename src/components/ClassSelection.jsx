import { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Link } from 'wouter';
import { Book, Calculator, Atom, Globe, ArrowRight } from 'lucide-react';

export default function ClassSelection() {
  const [selectedBoard, setSelectedBoard] = useState('cbse');

  const boards = [
    { id: 'cbse', name: 'CBSE', color: 'from-blue-600 to-blue-700' },
    { id: 'icse', name: 'ICSE', color: 'from-green-600 to-green-700' },
    { id: 'chse', name: 'CHSE', color: 'from-purple-600 to-purple-700' },
  ];

  const classData = [
    {
      grade: 6,
      subjects: ['Math', 'Science', 'Social'],
      progress: 25,
      totalLessons: 20,
      completedLessons: 8,
      icon: <Book className="h-6 w-6" />,
      color: 'from-primary to-accent',
    },
    {
      grade: 7,
      subjects: ['Chemistry', 'Physics', 'Biology'],
      progress: 60,
      totalLessons: 12,
      completedLessons: 3,
      icon: <Atom className="h-6 w-6" />,
      color: 'from-green-500 to-emerald-400',
    },
    {
      grade: 8,
      subjects: ['CS', 'Algebra'],
      progress: 15,
      totalLessons: 15,
      completedLessons: 4,
      icon: <Calculator className="h-6 w-6" />,
      color: 'from-orange-500 to-yellow-400',
    },
    {
      grade: 9,
      subjects: ['Advanced Math', 'Physics', 'Chemistry'],
      progress: 40,
      totalLessons: 25,
      completedLessons: 10,
      icon: <Globe className="h-6 w-6" />,
      color: 'from-red-500 to-pink-500',
    },
    {
      grade: 10,
      subjects: ['Board Prep', 'Advanced Science'],
      progress: 80,
      totalLessons: 30,
      completedLessons: 24,
      icon: <Book className="h-6 w-6" />,
      color: 'from-indigo-500 to-purple-500',
    },
    {
      grade: 11,
      subjects: ['Pre-Engineering', 'Advanced Math'],
      progress: 20,
      totalLessons: 35,
      completedLessons: 7,
      icon: <Atom className="h-6 w-6" />,
      color: 'from-teal-500 to-cyan-500',
    },
    {
      grade: 12,
      subjects: ['Engineering Prep', 'Competitive Exams'],
      progress: 5,
      totalLessons: 40,
      completedLessons: 2,
      icon: <Calculator className="h-6 w-6" />,
      color: 'from-violet-500 to-purple-600',
    },
  ];

  return (
    <section id="classes" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Learning Path
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select your board and class to start your personalized learning journey
          </p>
        </div>

        {/* Board Selection */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-6 text-center">Select Your Board</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {boards.map((board) => (
              <Button
                key={board.id}
                onClick={() => setSelectedBoard(board.id)}
                className={`group relative overflow-hidden rounded-xl px-6 py-4 font-semibold text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl bg-gradient-to-br ${board.color} ${
                  selectedBoard === board.id ? 'ring-2 ring-white/50' : ''
                }`}
                data-testid={`board-${board.id}`}
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative flex items-center space-x-3">
                  <i className="fas fa-graduation-cap"></i>
                  <span>{board.name}</span>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Class Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classData.map((classInfo) => (
            <Card
              key={classInfo.grade}
              className="group relative overflow-hidden bg-gradient-to-br from-card to-secondary border border-border hover:scale-105 hover:shadow-2xl transition-all duration-500 cursor-pointer"
              data-testid={`class-card-${classInfo.grade}`}
            >
              <CardContent className="p-6">
                {/* Class Number Badge */}
                <div className="absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br text-white font-bold text-lg" 
                     style={{ background: `linear-gradient(135deg, var(--${classInfo.color.split(' ')[1].replace('from-', '').replace('to-', '')}), var(--${classInfo.color.split(' ')[2] ? classInfo.color.split(' ')[2].replace('to-', '') : classInfo.color.split(' ')[1].replace('from-', '')}))` }}>
                  {classInfo.grade}
                </div>

                {/* Class Icon */}
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${classInfo.color} bg-opacity-20 mb-4 group-hover:scale-110 transition-transform text-primary`}>
                  {classInfo.icon}
                </div>

                {/* Class Info */}
                <h3 className="text-2xl font-bold mb-3">Class {classInfo.grade}</h3>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                  {classInfo.grade <= 8 
                    ? 'Foundation subjects with interactive learning' 
                    : 'Advanced concepts and competitive exam preparation'}
                </p>

                {/* Subject Preview */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {classInfo.subjects.map((subject, index) => (
                    <Badge key={subject} variant="secondary" className="text-xs">
                      <i className={`${index === 0 ? 'fas fa-calculator' : index === 1 ? 'fas fa-atom' : 'fas fa-globe'} mr-1`}></i>
                      {subject}
                    </Badge>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-primary">{classInfo.progress}%</span>
                  </div>
                  <Progress value={classInfo.progress} className="h-2" />
                </div>

                {/* Enter Button */}
                <Link href={`/subjects/${selectedBoard}/${classInfo.grade}`}>
                  <Button
                    className={`w-full rounded-xl bg-gradient-to-r ${classInfo.color} py-3 text-sm font-semibold text-white hover:shadow-lg transition-all duration-300 group-hover:scale-105`}
                    data-testid={`enter-class-${classInfo.grade}`}
                  >
                    <ArrowRight className="mr-2 h-4 w-4" />
                    {classInfo.progress > 0 ? 'Continue Learning' : 'Start Learning'}
                  </Button>
                </Link>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${classInfo.color} opacity-0 group-hover:opacity-100 transition-all duration-500`}></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
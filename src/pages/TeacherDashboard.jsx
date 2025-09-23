import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from '../components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Progress } from '../components/ui/progress';
import { exportToCSV } from '../utils/csvExport';
import { 
  Users, 
  TrendingUp, 
  Clock, 
  Trophy, 
  Download, 
  RefreshCw, 
  Search,
  Crown,
  Medal,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

/**
 * @typedef {Object} StudentData
 * @property {string} id
 * @property {string} name
 * @property {string} class
 * @property {number} points
 * @property {number} progress
 * @property {string} lastActive
 * @property {'active' | 'away' | 'inactive'} status
 * @property {string} avatar
 */

export default function TeacherDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBoard, setSelectedBoard] = useState('cbse');
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 10;

  // Fetch analytics data
  const { data: analytics, isLoading: analyticsLoading, refetch } = useQuery({
    queryKey: ['/api/analytics', selectedBoard],
    enabled: true,
  });

  // Mock student data for demonstration
  const allStudents = [
    {
      id: '1',
      name: 'Ravi Kumar',
      class: 'Class 6-A',
      points: 1250,
      progress: 75,
      lastActive: '2 hours ago',
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=60&h=60&fit=crop&crop=face'
    },
    {
      id: '2',
      name: 'Priya Sharma',
      class: 'Class 7-B',
      points: 950,
      progress: 50,
      lastActive: '1 day ago',
      status: 'away',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face'
    },
    {
      id: '3',
      name: 'Arjun Patel',
      class: 'Class 8-C',
      points: 1800,
      progress: 85,
      lastActive: '30 min ago',
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face'
    },
    {
      id: '4',
      name: 'Sneha Reddy',
      class: 'Class 9-A',
      points: 1400,
      progress: 68,
      lastActive: '4 hours ago',
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face'
    },
    {
      id: '5',
      name: 'Karthik Singh',
      class: 'Class 10-B',
      points: 2100,
      progress: 92,
      lastActive: '1 hour ago',
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face'
    }
  ];

  // Filter students based on search
  const filteredStudents = allStudents.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.class.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Paginate students
  const startIndex = (currentPage - 1) * studentsPerPage;
  const paginatedStudents = filteredStudents.slice(startIndex, startIndex + studentsPerPage);
  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

  // Top performers (sorted by points)
  const topPerformers = [...allStudents]
    .sort((a, b) => b.points - a.points)
    .slice(0, 3);

  const handleExportCSV = () => {
    const csvData = allStudents.map(student => ({
      'Student Name': student.name,
      'Class': student.class,
      'Points': student.points,
      'Progress (%)': student.progress,
      'Last Active': student.lastActive,
      'Status': student.status
    }));

    exportToCSV(csvData, 'student-progress-report.csv');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-400/10 text-green-400 border-green-400/20">Active</Badge>;
      case 'away':
        return <Badge className="bg-yellow-400/10 text-yellow-400 border-yellow-400/20">Away</Badge>;
      default:
        return <Badge className="bg-gray-400/10 text-gray-400 border-gray-400/20">Inactive</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="pt-8 pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Teacher Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12">
            <div>
              <Badge className="bg-primary/10 border border-primary/20 text-primary mb-4">
                <Users className="mr-2 h-4 w-4" />
                Teacher Dashboard
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Class Analytics &{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Insights
                </span>
              </h2>
              <p className="text-muted-foreground">
                Monitor your students' progress and engagement
              </p>
            </div>
            
            <div className="flex items-center space-x-4 mt-6 lg:mt-0">
              <Button
                variant="outline"
                onClick={handleExportCSV}
                className="flex items-center space-x-2"
                data-testid="export-csv"
              >
                <Download className="h-4 w-4 text-primary" />
                <span>Export CSV</span>
              </Button>
              <Button
                onClick={() => refetch()}
                className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-all duration-300"
                disabled={analyticsLoading}
                data-testid="refresh-data"
              >
                <RefreshCw className={`mr-2 h-4 w-4 ${analyticsLoading ? 'animate-spin' : ''}`} />
                Refresh Data
              </Button>
            </div>
          </div>

          {/* Class Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="hover:border-blue-500/50 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-500/20 mx-auto mb-4">
                  <Users className="h-7 w-7 text-blue-500" />
                </div>
                <div className="text-3xl font-bold text-blue-500 mb-2">
                  {allStudents.length}
                </div>
                <div className="text-sm text-muted-foreground">Total Students</div>
                <div className="text-xs text-green-400 mt-1">+3 this week</div>
              </CardContent>
            </Card>
            
            <Card className="hover:border-green-400/50 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-400/20 mx-auto mb-4">
                  <TrendingUp className="h-7 w-7 text-green-400" />
                </div>
                <div className="text-3xl font-bold text-green-400 mb-2">78%</div>
                <div className="text-sm text-muted-foreground">Avg. Completion</div>
                <div className="text-xs text-green-400 mt-1">+5% from last week</div>
              </CardContent>
            </Card>
            
            <Card className="hover:border-accent/50 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/20 mx-auto mb-4">
                  <Clock className="h-7 w-7 text-accent" />
                </div>
                <div className="text-3xl font-bold text-accent mb-2">2.5h</div>
                <div className="text-sm text-muted-foreground">Avg. Study Time</div>
                <div className="text-xs text-accent mt-1">per student/day</div>
              </CardContent>
            </Card>
            
            <Card className="hover:border-yellow-400/50 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow-400/20 mx-auto mb-4">
                  <Trophy className="h-7 w-7 text-yellow-400" />
                </div>
                <div className="text-3xl font-bold text-yellow-400 mb-2">89%</div>
                <div className="text-sm text-muted-foreground">Quiz Success Rate</div>
                <div className="text-xs text-yellow-400 mt-1">Above target</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Student Performance Table */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader className="border-b border-border">
                  <div className="flex items-center justify-between">
                    <CardTitle>Student Performance</CardTitle>
                    <div className="flex items-center space-x-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          type="text"
                          placeholder="Search students..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 w-64"
                          data-testid="search-students"
                        />
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-secondary/50">
                        <tr>
                          <th className="text-left p-4 font-medium text-sm">Student</th>
                          <th className="text-left p-4 font-medium text-sm">Points</th>
                          <th className="text-left p-4 font-medium text-sm">Progress</th>
                          <th className="text-left p-4 font-medium text-sm">Last Active</th>
                          <th className="text-left p-4 font-medium text-sm">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {paginatedStudents.map((student) => (
                          <tr key={student.id} className="hover:bg-secondary/30 transition-colors">
                            <td className="p-4">
                              <div className="flex items-center space-x-3">
                                <img
                                  src={student.avatar}
                                  alt={`${student.name} avatar`}
                                  className="h-10 w-10 rounded-full object-cover"
                                />
                                <div>
                                  <div className="font-medium">{student.name}</div>
                                  <div className="text-sm text-muted-foreground">{student.class}</div>
                                </div>
                              </div>
                            </td>
                            <td className="p-4">
                              <div className="font-medium text-primary">{student.points}</div>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center space-x-2">
                                <Progress value={student.progress} className="w-24 h-2" />
                                <span className="text-sm text-muted-foreground">{student.progress}%</span>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className="text-sm text-muted-foreground">{student.lastActive}</span>
                            </td>
                            <td className="p-4">
                              {getStatusBadge(student.status)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  {/* Pagination */}
                  <div className="p-4 border-t border-border">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>
                        Showing {startIndex + 1} to {Math.min(startIndex + studentsPerPage, filteredStudents.length)} of {filteredStudents.length} students
                      </span>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                          disabled={currentPage === 1}
                          data-testid="previous-page"
                        >
                          <ChevronLeft className="h-4 w-4" />
                          Previous
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                          disabled={currentPage === totalPages}
                          data-testid="next-page"
                        >
                          Next
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats & Actions */}
            <div className="space-y-8">
              {/* Top Performers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Trophy className="mr-2 h-5 w-5 text-yellow-400" />
                    Top Performers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topPerformers.map((student, index) => (
                      <div key={student.id} className="flex items-center space-x-3">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-full font-bold text-sm text-white ${
                          index === 0 ? 'bg-yellow-400' : 
                          index === 1 ? 'bg-gray-400' : 
                          'bg-amber-600'
                        }`}>
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{student.name}</div>
                          <div className="text-sm text-muted-foreground">{student.points} points</div>
                        </div>
                        {index === 0 ? (
                          <Crown className="h-5 w-5 text-yellow-400" />
                        ) : (
                          <Medal className={`h-5 w-5 ${index === 1 ? 'text-gray-400' : 'text-amber-600'}`} />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Class Insights */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="mr-2 h-5 w-5 text-primary" />
                    Class Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-green-400/10">
                      <div>
                        <div className="font-medium text-green-400">Quiz Completion</div>
                        <div className="text-sm text-muted-foreground">
                          {Math.floor(allStudents.length * 0.89)}/{allStudents.length} students completed
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-green-400">89%</div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg bg-primary/10">
                      <div>
                        <div className="font-medium text-primary">Average Score</div>
                        <div className="text-sm text-muted-foreground">Last week's quizzes</div>
                      </div>
                      <div className="text-2xl font-bold text-primary">78%</div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg bg-accent/10">
                      <div>
                        <div className="font-medium text-accent">Engagement</div>
                        <div className="text-sm text-muted-foreground">Daily active users</div>
                      </div>
                      <div className="text-2xl font-bold text-accent">92%</div>
                    </div>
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
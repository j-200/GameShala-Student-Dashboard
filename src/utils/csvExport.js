export function exportToCSV(data, filename) {
  if (!data || data.length === 0) {
    console.warn('No data provided for CSV export');
    return;
  }

  // Get headers from the first object
  const headers = Object.keys(data[0]);
  
  // Create CSV content
  const csvContent = [
    // Header row
    headers.join(','),
    // Data rows
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        // Escape commas and quotes in values
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');

  // Create and download the file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  // Modern browsers
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = filename;
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatStudentDataForCSV(students) {
  return students.map(student => ({
    'Student Name': student.name,
    'Class': student.class,
    'Points': student.points,
    'Progress (%)': student.progress,
    'Lessons Completed': student.lessonsCompleted || 0,
    'Quizzes Taken': student.quizzesTaken || 0,
    'Average Score (%)': student.averageScore || 0,
    'Time Spent (hours)': student.timeSpent || 0,
    'Last Active': student.lastActive,
    'Status': student.status,
    'Badges Earned': student.badges?.length || 0,
    'Current Streak': student.streak || 0
  }));
}

export function formatAnalyticsDataForCSV(analytics) {
  return [
    {
      'Metric': 'Total Students',
      'Value': analytics.totalStudents || 0,
      'Date': new Date().toLocaleDateString()
    },
    {
      'Metric': 'Average Completion Rate (%)',
      'Value': analytics.completionRate || 0,
      'Date': new Date().toLocaleDateString()
    },
    {
      'Metric': 'Average Points',
      'Value': analytics.averagePoints || 0,
      'Date': new Date().toLocaleDateString()
    },
    {
      'Metric': 'Average Quiz Score (%)',
      'Value': analytics.averageScore || 0,
      'Date': new Date().toLocaleDateString()
    },
    {
      'Metric': 'Active Students',
      'Value': analytics.activeStudents || 0,
      'Date': new Date().toLocaleDateString()
    }
  ];
}

export function formatProgressDataForCSV(progressData) {
  return progressData.map(progress => ({
    'Student ID': progress.studentId,
    'Subject': progress.subject,
    'Lesson ID': progress.lessonId,
    'Completed': progress.completed ? 'Yes' : 'No',
    'Score': progress.score || 'N/A',
    'Time Spent (minutes)': progress.timeSpent ? Math.round(progress.timeSpent / 60) : 0,
    'Completion Date': progress.completedAt ? new Date(progress.completedAt).toLocaleDateString() : 'Not completed'
  }));
}
import { randomUUID } from "crypto";

export class MemStorage {
  constructor() {
    this.users = new Map();
    this.studentProfiles = new Map();
    this.lessonProgress = new Map();
    this.gameScores = new Map();
    this.badges = new Map();
    this.initializeBadges();
  }

  initializeBadges() {
    const defaultBadges = [
      {
        id: "first-lesson",
        name: "First Steps",
        description: "Completed your first lesson",
        icon: "fas fa-baby",
        condition: "lessons_completed >= 1"
      },
      {
        id: "quiz-master",
        name: "Quiz Master",
        description: "Scored 100% on a quiz",
        icon: "fas fa-trophy",
        condition: "quiz_perfect_score >= 1"
      },
      {
        id: "week-warrior",
        name: "Week Warrior",
        description: "7-day learning streak",
        icon: "fas fa-fire",
        condition: "streak >= 7"
      },
      {
        id: "point-collector",
        name: "Point Collector",
        description: "Earned 1000+ points",
        icon: "fas fa-star",
        condition: "total_points >= 1000"
      },
      {
        id: "matching-master",
        name: "Matching Master",
        description: "Perfect score on matching game",
        icon: "fas fa-puzzle-piece",
        condition: "matching_perfect >= 1"
      },
      {
        id: "consistent-learner",
        name: "Consistent Learner",
        description: "15-day learning streak",
        icon: "fas fa-medal",
        condition: "streak >= 15"
      }
    ];

    defaultBadges.forEach(badge => {
      this.badges.set(badge.id, badge);
    });
  }

  async getUser(id) {
    return this.users.get(id);
  }

  async getUserByUsername(username) {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser) {
    const id = randomUUID();
    const user = { 
      ...insertUser, 
      id,
      role: insertUser.role || 'student',
      email: insertUser.email || null,
      avatar: insertUser.avatar || null,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async getStudentProfile(userId) {
    return Array.from(this.studentProfiles.values()).find(
      profile => profile.userId === userId
    );
  }

  async createStudentProfile(profile) {
    const id = randomUUID();
    const studentProfile = {
      ...profile,
      id,
      points: 0,
      streak: 0,
      badges: [],
      lastActive: new Date()
    };
    this.studentProfiles.set(id, studentProfile);
    return studentProfile;
  }

  async updateStudentProfile(id, updates) {
    const profile = this.studentProfiles.get(id);
    if (!profile) return undefined;

    const updatedProfile = { ...profile, ...updates };
    this.studentProfiles.set(id, updatedProfile);
    return updatedProfile;
  }

  async getLessonProgress(studentId) {
    return Array.from(this.lessonProgress.values()).filter(
      progress => progress.studentId === studentId
    );
  }

  async createLessonProgress(progress) {
    const id = randomUUID();
    const lessonProgress = {
      ...progress,
      id,
      completed: progress.completed || false,
      score: progress.score || null,
      timeSpent: progress.timeSpent || null,
      completedAt: progress.completed ? new Date() : null
    };
    this.lessonProgress.set(id, lessonProgress);
    return lessonProgress;
  }

  async updateLessonProgress(id, updates) {
    const progress = this.lessonProgress.get(id);
    if (!progress) return undefined;

    const updatedProgress = { ...progress, ...updates };
    if (updates.completed && !progress.completed) {
      updatedProgress.completedAt = new Date();
    }
    this.lessonProgress.set(id, updatedProgress);
    return updatedProgress;
  }

  async getGameScores(studentId) {
    return Array.from(this.gameScores.values()).filter(
      score => score.studentId === studentId
    );
  }

  async createGameScore(score) {
    const id = randomUUID();
    const gameScore = {
      ...score,
      id,
      timeTaken: score.timeTaken || null,
      playedAt: new Date()
    };
    this.gameScores.set(id, gameScore);
    return gameScore;
  }

  async getAllBadges() {
    return Array.from(this.badges.values());
  }

  async getStudentBadges(studentId) {
    const profile = this.studentProfiles.get(studentId);
    return profile?.badges || [];
  }

  async awardBadge(studentId, badgeId) {
    const profile = this.studentProfiles.get(studentId);
    if (profile && profile.badges && !profile.badges.includes(badgeId)) {
      profile.badges.push(badgeId);
      this.studentProfiles.set(studentId, profile);
    }
  }

  async getClassAnalytics(board, grade) {
    const profiles = Array.from(this.studentProfiles.values())
      .filter(p => p.board === board && (grade === undefined || p.grade === grade));

    const totalStudents = profiles.length;
    const totalPoints = profiles.reduce((sum, p) => sum + (p.points || 0), 0);
    const averagePoints = totalStudents > 0 ? totalPoints / totalStudents : 0;

    const allProgress = Array.from(this.lessonProgress.values())
      .filter(p => profiles.some(profile => profile.id === p.studentId));

    const completedLessons = allProgress.filter(p => p.completed).length;
    const totalLessons = allProgress.length;
    const completionRate = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

    const allScores = Array.from(this.gameScores.values())
      .filter(s => profiles.some(profile => profile.id === s.studentId));

    const averageScore = allScores.length > 0 
      ? allScores.reduce((sum, s) => sum + (s.score / s.maxScore * 100), 0) / allScores.length 
      : 0;

    return {
      totalStudents,
      averagePoints,
      completionRate,
      averageScore,
      activeStudents: profiles.filter(p => {
        const daysSinceActive = (Date.now() - (p.lastActive?.getTime() || 0)) / (1000 * 60 * 60 * 24);
        return daysSinceActive <= 7;
      }).length
    };
  }
}

export const storage = new MemStorage();
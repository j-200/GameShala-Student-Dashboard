import express from "express";
import { createServer } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { insertUserSchema, insertStudentProfileSchema, insertLessonProgressSchema, insertGameScoreSchema } from "@shared/schema";

export async function registerRoutes(app) {
  // User routes
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.json(user);
    } catch (error) {
      res.status(400).json({ error: "Invalid user data" });
    }
  });

  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  // Student profile routes
  app.post("/api/student-profiles", async (req, res) => {
    try {
      const profileData = insertStudentProfileSchema.parse(req.body);
      const profile = await storage.createStudentProfile(profileData);
      res.json(profile);
    } catch (error) {
      res.status(400).json({ error: "Invalid profile data" });
    }
  });

  app.get("/api/student-profiles/user/:userId", async (req, res) => {
    try {
      const profile = await storage.getStudentProfile(req.params.userId);
      if (!profile) {
        return res.status(404).json({ error: "Profile not found" });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch profile" });
    }
  });

  app.patch("/api/student-profiles/:id", async (req, res) => {
    try {
      const updates = req.body;
      const profile = await storage.updateStudentProfile(req.params.id, updates);
      if (!profile) {
        return res.status(404).json({ error: "Profile not found" });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: "Failed to update profile" });
    }
  });

  // Lesson progress routes
  app.get("/api/lesson-progress/:studentId", async (req, res) => {
    try {
      const progress = await storage.getLessonProgress(req.params.studentId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch progress" });
    }
  });

  app.post("/api/lesson-progress", async (req, res) => {
    try {
      const progressData = insertLessonProgressSchema.parse(req.body);
      const progress = await storage.createLessonProgress(progressData);
      res.json(progress);
    } catch (error) {
      res.status(400).json({ error: "Invalid progress data" });
    }
  });

  // Game score routes
  app.get("/api/game-scores/:studentId", async (req, res) => {
    try {
      const scores = await storage.getGameScores(req.params.studentId);
      res.json(scores);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch scores" });
    }
  });

  app.post("/api/game-scores", async (req, res) => {
    try {
      const scoreData = insertGameScoreSchema.parse(req.body);
      const score = await storage.createGameScore(scoreData);
      
      // Check for badge achievements
      const studentProfile = await storage.getStudentProfile(scoreData.studentId);
      if (studentProfile) {
        // Award badges based on score
        if (scoreData.score === scoreData.maxScore) {
          if (scoreData.gameType === 'quiz') {
            await storage.awardBadge(scoreData.studentId, 'quiz-master');
          } else if (scoreData.gameType === 'matching') {
            await storage.awardBadge(scoreData.studentId, 'matching-master');
          }
        }

        // Update points
        const pointsEarned = Math.floor((scoreData.score / scoreData.maxScore) * 100);
        await storage.updateStudentProfile(scoreData.studentId, {
          points: (studentProfile.points || 0) + pointsEarned,
          lastActive: new Date()
        });

        // Check for point milestones
        if ((studentProfile.points || 0) + pointsEarned >= 1000) {
          await storage.awardBadge(scoreData.studentId, 'point-collector');
        }
      }

      res.json(score);
    } catch (error) {
      res.status(400).json({ error: "Invalid score data" });
    }
  });

  // Badge routes
  app.get("/api/badges", async (req, res) => {
    try {
      const badges = await storage.getAllBadges();
      res.json(badges);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch badges" });
    }
  });

  app.get("/api/badges/:studentId", async (req, res) => {
    try {
      const badgeIds = await storage.getStudentBadges(req.params.studentId);
      const allBadges = await storage.getAllBadges();
      const studentBadges = allBadges.filter(badge => badgeIds.includes(badge.id));
      res.json(studentBadges);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch student badges" });
    }
  });

  // Analytics routes for teachers
  app.get("/api/analytics/:board", async (req, res) => {
    try {
      const { board } = req.params;
      const grade = req.query.grade ? parseInt(req.query.grade) : undefined;
      const analytics = await storage.getClassAnalytics(board, grade);
      res.json(analytics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
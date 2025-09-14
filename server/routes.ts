import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateThreadSchema, insertThreadSchema, insertTweetSchema, updateThreadSchema } from "@shared/schema";
import { generateThreadWithAI } from "./services/openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Generate thread with AI (with temporary API key override)
  app.post("/api/threads/generate", async (req, res) => {
    try {
      const { prompt, tempApiKey } = req.body;
      
      // Validate prompt
      const { prompt: validatedPrompt } = generateThreadSchema.parse({ prompt });
      
      const generatedThread = await generateThreadWithAI(validatedPrompt, tempApiKey);
      res.json(generatedThread);
    } catch (error) {
      console.error("Generate thread error:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to generate thread" 
      });
    }
  });

  // Get threads by user
  app.get("/api/threads", async (req, res) => {
    try {
      const userId = "default-user"; // For demo purposes
      const threads = await storage.getThreadsByUserIdWithTweets(userId);
      res.json(threads);
    } catch (error) {
      console.error("Get threads error:", error);
      res.status(500).json({ message: "Failed to fetch threads" });
    }
  });

  // Get threads by status
  app.get("/api/threads/status/:status", async (req, res) => {
    try {
      const { status } = req.params;
      const userId = "default-user";
      const allThreads = await storage.getThreadsByUserIdWithTweets(userId);
      const filteredThreads = allThreads.filter(thread => thread.status === status);
      res.json(filteredThreads);
    } catch (error) {
      console.error("Get threads by status error:", error);
      res.status(500).json({ message: "Failed to fetch threads" });
    }
  });

  // Get single thread
  app.get("/api/threads/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const thread = await storage.getThreadWithTweets(id);
      if (!thread) {
        return res.status(404).json({ message: "Thread not found" });
      }
      res.json(thread);
    } catch (error) {
      console.error("Get thread error:", error);
      res.status(500).json({ message: "Failed to fetch thread" });
    }
  });

  // Create thread
  app.post("/api/threads", async (req, res) => {
    try {
      const bodyData = { ...req.body, userId: "default-user" };
      
      // Convert string dates to Date objects if needed
      if (bodyData.scheduledAt && typeof bodyData.scheduledAt === 'string') {
        bodyData.scheduledAt = new Date(bodyData.scheduledAt);
      }
      if (bodyData.publishedAt && typeof bodyData.publishedAt === 'string') {
        bodyData.publishedAt = new Date(bodyData.publishedAt);
      }
      
      const threadData = insertThreadSchema.parse(bodyData);
      const thread = await storage.createThread(threadData);
      res.json(thread);
    } catch (error) {
      console.error("Create thread error:", error);
      res.status(500).json({ message: "Failed to create thread" });
    }
  });

  // Update thread
  app.patch("/api/threads/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = updateThreadSchema.parse(req.body);
      const thread = await storage.updateThread(id, updates);
      if (!thread) {
        return res.status(404).json({ message: "Thread not found" });
      }
      res.json(thread);
    } catch (error) {
      console.error("Update thread error:", error);
      res.status(500).json({ message: "Failed to update thread" });
    }
  });

  // Delete thread
  app.delete("/api/threads/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteThread(id);
      if (!deleted) {
        return res.status(404).json({ message: "Thread not found" });
      }
      res.json({ message: "Thread deleted successfully" });
    } catch (error) {
      console.error("Delete thread error:", error);
      res.status(500).json({ message: "Failed to delete thread" });
    }
  });

  // Get tweets by thread ID
  app.get("/api/tweets", async (req, res) => {
    try {
      const { threadId } = req.query;
      if (!threadId || typeof threadId !== 'string') {
        return res.status(400).json({ message: "threadId query parameter is required" });
      }
      
      const tweets = await storage.getTweetsByThreadId(threadId);
      res.json(tweets);
    } catch (error) {
      console.error("Get tweets error:", error);
      res.status(500).json({ message: "Failed to fetch tweets" });
    }
  });

  // Create tweet
  app.post("/api/tweets", async (req, res) => {
    try {
      const tweetData = insertTweetSchema.parse(req.body);
      const tweet = await storage.createTweet(tweetData);
      res.json(tweet);
    } catch (error) {
      console.error("Create tweet error:", error);
      res.status(500).json({ message: "Failed to create tweet" });
    }
  });

  // Update tweet
  app.patch("/api/tweets/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const tweet = await storage.updateTweet(id, updates);
      if (!tweet) {
        return res.status(404).json({ message: "Tweet not found" });
      }
      res.json(tweet);
    } catch (error) {
      console.error("Update tweet error:", error);
      res.status(500).json({ message: "Failed to update tweet" });
    }
  });

  // Delete tweet
  app.delete("/api/tweets/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteTweet(id);
      if (!deleted) {
        return res.status(404).json({ message: "Tweet not found" });
      }
      res.json({ message: "Tweet deleted successfully" });
    } catch (error) {
      console.error("Delete tweet error:", error);
      res.status(500).json({ message: "Failed to delete tweet" });
    }
  });

  // Replace all tweets for a thread (atomic operation)
  app.put("/api/threads/:id/tweets", async (req, res) => {
    try {
      const { id } = req.params;
      const { tweets } = req.body;
      
      if (!Array.isArray(tweets)) {
        return res.status(400).json({ message: "tweets must be an array" });
      }

      // Get existing tweets to delete them
      const existingTweets = await storage.getTweetsByThreadId(id);
      
      // Delete all existing tweets
      for (const tweet of existingTweets) {
        await storage.deleteTweet(tweet.id);
      }
      
      // Create new tweets
      const createdTweets = [];
      for (const tweetData of tweets) {
        if (tweetData.content && tweetData.content.trim()) {
          const validatedTweet = insertTweetSchema.parse({
            ...tweetData,
            threadId: id
          });
          const createdTweet = await storage.createTweet(validatedTweet);
          createdTweets.push(createdTweet);
        }
      }
      
      res.json({ message: "Tweets replaced successfully", tweets: createdTweets });
    } catch (error) {
      console.error("Replace tweets error:", error);
      res.status(500).json({ message: "Failed to replace tweets" });
    }
  });

  // Reorder tweets
  app.patch("/api/threads/:id/reorder", async (req, res) => {
    try {
      const { id } = req.params;
      const { tweetIds } = req.body;
      
      if (!Array.isArray(tweetIds)) {
        return res.status(400).json({ message: "tweetIds must be an array" });
      }

      await storage.reorderTweets(id, tweetIds);
      res.json({ message: "Tweets reordered successfully" });
    } catch (error) {
      console.error("Reorder tweets error:", error);
      res.status(500).json({ message: "Failed to reorder tweets" });
    }
  });

  // Get user profile
  app.get("/api/user", async (req, res) => {
    try {
      const user = await storage.getUser("default-user");
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

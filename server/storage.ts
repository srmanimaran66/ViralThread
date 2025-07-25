import { type User, type InsertUser, type Thread, type InsertThread, type Tweet, type InsertTweet, type ThreadWithTweets, type UpdateThread } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Thread methods
  getThread(id: string): Promise<Thread | undefined>;
  getThreadWithTweets(id: string): Promise<ThreadWithTweets | undefined>;
  getThreadsByUserId(userId: string): Promise<Thread[]>;
  getThreadsByUserIdWithTweets(userId: string): Promise<ThreadWithTweets[]>;
  getScheduledThreads(): Promise<ThreadWithTweets[]>;
  createThread(thread: InsertThread): Promise<Thread>;
  updateThread(id: string, updates: UpdateThread): Promise<Thread | undefined>;
  deleteThread(id: string): Promise<boolean>;

  // Tweet methods
  getTweetsByThreadId(threadId: string): Promise<Tweet[]>;
  createTweet(tweet: InsertTweet): Promise<Tweet>;
  updateTweet(id: string, updates: Partial<InsertTweet>): Promise<Tweet | undefined>;
  deleteTweet(id: string): Promise<boolean>;
  reorderTweets(threadId: string, tweetIds: string[]): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private threads: Map<string, Thread>;
  private tweets: Map<string, Tweet>;

  constructor() {
    this.users = new Map();
    this.threads = new Map();
    this.tweets = new Map();

    // Add default user
    const defaultUser: User = {
      id: "default-user",
      username: "johndoe",
      password: "password",
      name: "John Doe",
      handle: "@johndoe",
      initials: "JD"
    };
    this.users.set(defaultUser.id, defaultUser);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getThread(id: string): Promise<Thread | undefined> {
    return this.threads.get(id);
  }

  async getThreadWithTweets(id: string): Promise<ThreadWithTweets | undefined> {
    const thread = this.threads.get(id);
    if (!thread) return undefined;

    const tweets = await this.getTweetsByThreadId(id);
    return { ...thread, tweets };
  }

  async getThreadsByUserId(userId: string): Promise<Thread[]> {
    return Array.from(this.threads.values()).filter(
      (thread) => thread.userId === userId
    );
  }

  async getThreadsByUserIdWithTweets(userId: string): Promise<ThreadWithTweets[]> {
    const threads = await this.getThreadsByUserId(userId);
    const threadsWithTweets: ThreadWithTweets[] = [];

    for (const thread of threads) {
      const tweets = await this.getTweetsByThreadId(thread.id);
      threadsWithTweets.push({ ...thread, tweets });
    }

    return threadsWithTweets;
  }

  async getScheduledThreads(): Promise<ThreadWithTweets[]> {
    const scheduledThreads = Array.from(this.threads.values()).filter(
      (thread) => thread.status === "scheduled" && thread.scheduledAt
    );

    const threadsWithTweets: ThreadWithTweets[] = [];
    for (const thread of scheduledThreads) {
      const tweets = await this.getTweetsByThreadId(thread.id);
      threadsWithTweets.push({ ...thread, tweets });
    }

    return threadsWithTweets;
  }

  async createThread(insertThread: InsertThread): Promise<Thread> {
    const id = randomUUID();
    const now = new Date();
    const thread: Thread = {
      id,
      userId: insertThread.userId,
      title: insertThread.title || null,
      status: insertThread.status || "draft",
      scheduledAt: insertThread.scheduledAt || null,
      publishedAt: insertThread.publishedAt || null,
      createdAt: now,
      updatedAt: now,
    };
    this.threads.set(id, thread);
    return thread;
  }

  async updateThread(id: string, updates: UpdateThread): Promise<Thread | undefined> {
    const thread = this.threads.get(id);
    if (!thread) return undefined;

    const updatedThread: Thread = {
      ...thread,
      ...updates,
      updatedAt: new Date(),
    };
    this.threads.set(id, updatedThread);
    return updatedThread;
  }

  async deleteThread(id: string): Promise<boolean> {
    // Delete all tweets in the thread first
    const tweets = await this.getTweetsByThreadId(id);
    for (const tweet of tweets) {
      this.tweets.delete(tweet.id);
    }

    return this.threads.delete(id);
  }

  async getTweetsByThreadId(threadId: string): Promise<Tweet[]> {
    return Array.from(this.tweets.values())
      .filter((tweet) => tweet.threadId === threadId)
      .sort((a, b) => a.position - b.position);
  }

  async createTweet(insertTweet: InsertTweet): Promise<Tweet> {
    const id = randomUUID();
    const tweet: Tweet = {
      ...insertTweet,
      id,
      createdAt: new Date(),
    };
    this.tweets.set(id, tweet);
    return tweet;
  }

  async updateTweet(id: string, updates: Partial<InsertTweet>): Promise<Tweet | undefined> {
    const tweet = this.tweets.get(id);
    if (!tweet) return undefined;

    const updatedTweet: Tweet = {
      ...tweet,
      ...updates,
    };
    this.tweets.set(id, updatedTweet);
    return updatedTweet;
  }

  async deleteTweet(id: string): Promise<boolean> {
    return this.tweets.delete(id);
  }

  async reorderTweets(threadId: string, tweetIds: string[]): Promise<void> {
    for (let i = 0; i < tweetIds.length; i++) {
      const tweet = this.tweets.get(tweetIds[i]);
      if (tweet && tweet.threadId === threadId) {
        const updatedTweet: Tweet = {
          ...tweet,
          position: i,
        };
        this.tweets.set(tweet.id, updatedTweet);
      }
    }
  }
}

export const storage = new MemStorage();

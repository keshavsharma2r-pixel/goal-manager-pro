import { db } from "./db";
import {
  goals, dailyRoutineItems, goalLogs,
  type CreateGoalRequest, type UpdateGoalRequest, type Goal,
  type CreateRoutineRequest, type UpdateRoutineRequest, type RoutineItem,
  type CreateGoalLogRequest, type GoalLog
} from "@shared/schema";
import { eq, sql } from "drizzle-orm";
import { authStorage } from "./replit_integrations/auth/storage";

export interface IStorage {
  // Goals
  getGoals(userId: string): Promise<Goal[]>;
  getGoal(id: number): Promise<Goal | undefined>;
  createGoal(userId: string, goal: CreateGoalRequest): Promise<Goal>;
  updateGoal(id: number, updates: UpdateGoalRequest): Promise<Goal>;
  deleteGoal(id: number): Promise<void>;

  // Routines
  getRoutines(userId: string): Promise<RoutineItem[]>;
  createRoutine(userId: string, routine: CreateRoutineRequest): Promise<RoutineItem>;
  updateRoutine(id: number, updates: UpdateRoutineRequest): Promise<RoutineItem>;
  deleteRoutine(id: number): Promise<void>;

  // Logs
  createGoalLog(log: CreateGoalLogRequest): Promise<GoalLog>;
}

export class DatabaseStorage implements IStorage {
  // Goals
  async getGoals(userId: string): Promise<Goal[]> {
    return await db.select().from(goals).where(eq(goals.userId, userId));
  }

  async getGoal(id: number): Promise<Goal | undefined> {
    const [goal] = await db.select().from(goals).where(eq(goals.id, id));
    return goal;
  }

  async createGoal(userId: string, goal: CreateGoalRequest): Promise<Goal> {
    const [newGoal] = await db.insert(goals).values({ ...goal, userId }).returning();
    return newGoal;
  }

  async updateGoal(id: number, updates: UpdateGoalRequest): Promise<Goal> {
    const [updated] = await db.update(goals)
      .set(updates)
      .where(eq(goals.id, id))
      .returning();
    return updated;
  }

  async deleteGoal(id: number): Promise<void> {
    await db.delete(goals).where(eq(goals.id, id));
  }

  // Routines
  async getRoutines(userId: string): Promise<RoutineItem[]> {
    return await db.select().from(dailyRoutineItems).where(eq(dailyRoutineItems.userId, userId));
  }

  async createRoutine(userId: string, routine: CreateRoutineRequest): Promise<RoutineItem> {
    const [item] = await db.insert(dailyRoutineItems).values({ ...routine, userId }).returning();
    return item;
  }

  async updateRoutine(id: number, updates: UpdateRoutineRequest): Promise<RoutineItem> {
    const [updated] = await db.update(dailyRoutineItems)
      .set(updates)
      .where(eq(dailyRoutineItems.id, id))
      .returning();
    return updated;
  }

  async deleteRoutine(id: number): Promise<void> {
    await db.delete(dailyRoutineItems).where(eq(dailyRoutineItems.id, id));
  }

  // Logs
  async createGoalLog(log: CreateGoalLogRequest): Promise<GoalLog> {
    const [newLog] = await db.insert(goalLogs).values(log).returning();

    // Automatically update the goal's current hours
    await db.execute(
      sql`UPDATE goals SET current_hours = current_hours + ${log.hours} WHERE id = ${log.goalId}`
    );

    return newLog;
  }
}

export const storage = new DatabaseStorage();

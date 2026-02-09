import { pgTable, text, serial, integer, boolean, timestamp, varchar, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "./models/auth";

export * from "./models/auth";

// === TABLE DEFINITIONS ===
export const goals = pgTable("goals", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(), // references users.id logically
  title: text("title").notNull(),
  description: text("description"),
  deadline: timestamp("deadline"),
  targetHours: real("target_hours").notNull().default(0),
  currentHours: real("current_hours").notNull().default(0),
  status: text("status").notNull().default("active"), // active, completed, archived
  createdAt: timestamp("created_at").defaultNow(),
});

export const dailyRoutineItems = pgTable("daily_routine_items", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  startTime: text("start_time").notNull(), // e.g. "09:00"
  endTime: text("end_time").notNull(),     // e.g. "10:00"
  activity: text("activity").notNull(),
  dayOfWeek: text("day_of_week"),          // e.g. "Monday", "All"
  completed: boolean("completed").default(false),
});

export const goalLogs = pgTable("goal_logs", {
  id: serial("id").primaryKey(),
  goalId: integer("goal_id").notNull(),
  hours: real("hours").notNull(),
  date: timestamp("date").defaultNow(),
  note: text("note"),
});

// === BASE SCHEMAS ===
export const insertGoalSchema = createInsertSchema(goals).omit({ id: true, userId: true, currentHours: true, createdAt: true });
export const insertRoutineSchema = createInsertSchema(dailyRoutineItems).omit({ id: true, userId: true });
export const insertGoalLogSchema = createInsertSchema(goalLogs).omit({ id: true, date: true });

// === EXPLICIT API CONTRACT TYPES ===
export type Goal = typeof goals.$inferSelect;
export type InsertGoal = z.infer<typeof insertGoalSchema>;
export type CreateGoalRequest = InsertGoal;
export type UpdateGoalRequest = Partial<InsertGoal> & { status?: string };

export type RoutineItem = typeof dailyRoutineItems.$inferSelect;
export type InsertRoutineItem = z.infer<typeof insertRoutineSchema>;
export type CreateRoutineRequest = InsertRoutineItem;
export type UpdateRoutineRequest = Partial<InsertRoutineItem>;

export type GoalLog = typeof goalLogs.$inferSelect;
export type CreateGoalLogRequest = z.infer<typeof insertGoalLogSchema>;

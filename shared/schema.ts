import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  _id: varchar("_id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
});

export const exercises = pgTable("exercises", {
  _id: varchar("_id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  description: text("description").notNull(),
  duration: integer("duration").notNull(),
  date: text("date").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
});

export const insertExerciseSchema = createInsertSchema(exercises).pick({
  userId: true,
  description: true,
  duration: true,
}).extend({
  date: z.string().optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertExercise = z.infer<typeof insertExerciseSchema>;
export type Exercise = typeof exercises.$inferSelect;

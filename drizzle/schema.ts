import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const news = mysqlTable("news", {
  id: int("id").autoincrement().primaryKey(),
  titleZhTW: text("titleZhTW").notNull(),
  titleZhCN: text("titleZhCN").notNull(),
  titleEn: text("titleEn").notNull(),
  descriptionZhTW: text("descriptionZhTW").notNull(),
  descriptionZhCN: text("descriptionZhCN").notNull(),
  descriptionEn: text("descriptionEn").notNull(),
  contentZhTW: text("contentZhTW"),
  contentZhCN: text("contentZhCN"),
  contentEn: text("contentEn"),
  categoryZhTW: varchar("categoryZhTW", { length: 64 }).notNull(),
  categoryZhCN: varchar("categoryZhCN", { length: 64 }).notNull(),
  categoryEn: varchar("categoryEn", { length: 64 }).notNull(),
  imageUrl: text("imageUrl"),
  publishedAt: timestamp("publishedAt").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type News = typeof news.$inferSelect;
export type InsertNews = typeof news.$inferInsert;

// TODO: Add your tables here
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// IRPH Lead Schema
export const irphLeads = pgTable("irph_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  mortgageYear: text("mortgage_year"),
  indexType: text("index_type"),
  fileName: text("file_name"),
  filePath: text("file_path"),
  rgpdConsent: text("rgpd_consent").notNull().default('true'),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertIrphLeadSchema = createInsertSchema(irphLeads).omit({
  id: true,
  createdAt: true,
}).extend({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  phone: z.string().min(9, "El teléfono debe tener al menos 9 dígitos"),
  email: z.string().email("Email inválido"),
  mortgageYear: z.string().optional(),
  indexType: z.string().optional(),
  fileName: z.string().optional(),
  filePath: z.string().optional(),
  rgpdConsent: z.string().refine((val) => val === 'true', {
    message: "Debe aceptar la política de privacidad"
  }),
});

export type InsertIrphLead = z.infer<typeof insertIrphLeadSchema>;
export type IrphLead = typeof irphLeads.$inferSelect;

// Calculator email capture schema
export const calculatorEmails = pgTable("calculator_emails", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  estimatedAmount: text("estimated_amount"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertCalculatorEmailSchema = createInsertSchema(calculatorEmails).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Email inválido"),
  estimatedAmount: z.string().optional(),
});

export type InsertCalculatorEmail = z.infer<typeof insertCalculatorEmailSchema>;
export type CalculatorEmail = typeof calculatorEmails.$inferSelect;

import { 
  type User, 
  type InsertUser,
  type IrphLead,
  type InsertIrphLead,
  type CalculatorEmail,
  type InsertCalculatorEmail,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createIrphLead(lead: InsertIrphLead): Promise<IrphLead>;
  getIrphLead(id: string): Promise<IrphLead | undefined>;
  getAllIrphLeads(): Promise<IrphLead[]>;
  
  createCalculatorEmail(email: InsertCalculatorEmail): Promise<CalculatorEmail>;
  getAllCalculatorEmails(): Promise<CalculatorEmail[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private irphLeads: Map<string, IrphLead>;
  private calculatorEmails: Map<string, CalculatorEmail>;

  constructor() {
    this.users = new Map();
    this.irphLeads = new Map();
    this.calculatorEmails = new Map();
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

  async createIrphLead(insertLead: InsertIrphLead): Promise<IrphLead> {
    const id = randomUUID();
    const lead: IrphLead = { 
      ...insertLead, 
      id,
      createdAt: new Date(),
    };
    this.irphLeads.set(id, lead);
    return lead;
  }

  async getIrphLead(id: string): Promise<IrphLead | undefined> {
    return this.irphLeads.get(id);
  }

  async getAllIrphLeads(): Promise<IrphLead[]> {
    return Array.from(this.irphLeads.values());
  }

  async createCalculatorEmail(insertEmail: InsertCalculatorEmail): Promise<CalculatorEmail> {
    const id = randomUUID();
    const email: CalculatorEmail = {
      ...insertEmail,
      id,
      createdAt: new Date(),
    };
    this.calculatorEmails.set(id, email);
    return email;
  }

  async getAllCalculatorEmails(): Promise<CalculatorEmail[]> {
    return Array.from(this.calculatorEmails.values());
  }
}

export const storage = new MemStorage();

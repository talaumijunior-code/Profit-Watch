import { type User, type InsertUser, type IncomeTransaction, type InsertIncomeTransaction, incomeTransactions } from "@shared/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import { eq, desc } from "drizzle-orm";
import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const db = drizzle(pool);

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllIncomeTransactions(): Promise<IncomeTransaction[]>;
  getIncomeTransaction(id: string): Promise<IncomeTransaction | undefined>;
  createIncomeTransaction(transaction: InsertIncomeTransaction): Promise<IncomeTransaction>;
  deleteIncomeTransaction(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    return undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    throw new Error("Not implemented");
  }

  async getAllIncomeTransactions(): Promise<IncomeTransaction[]> {
    const transactions = await db
      .select()
      .from(incomeTransactions)
      .orderBy(desc(incomeTransactions.date));
    return transactions;
  }

  async getIncomeTransaction(id: string): Promise<IncomeTransaction | undefined> {
    const [transaction] = await db
      .select()
      .from(incomeTransactions)
      .where(eq(incomeTransactions.id, id))
      .limit(1);
    return transaction;
  }

  async createIncomeTransaction(transaction: InsertIncomeTransaction): Promise<IncomeTransaction> {
    const [newTransaction] = await db
      .insert(incomeTransactions)
      .values(transaction)
      .returning();
    return newTransaction;
  }

  async deleteIncomeTransaction(id: string): Promise<void> {
    await db
      .delete(incomeTransactions)
      .where(eq(incomeTransactions.id, id));
  }
}

export const storage = new DatabaseStorage();

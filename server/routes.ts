import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertIncomeTransactionSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/income-transactions", async (req, res) => {
    try {
      const transactions = await storage.getAllIncomeTransactions();
      res.json(transactions);
    } catch (error) {
      console.error("Error fetching income transactions:", error);
      res.status(500).json({ error: "Failed to fetch income transactions" });
    }
  });

  app.post("/api/income-transactions", async (req, res) => {
    try {
      const validationResult = insertIncomeTransactionSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        const errorMessage = fromZodError(validationResult.error).toString();
        return res.status(400).json({ error: errorMessage });
      }

      const newTransaction = await storage.createIncomeTransaction(validationResult.data);
      res.status(201).json(newTransaction);
    } catch (error) {
      console.error("Error creating income transaction:", error);
      res.status(500).json({ error: "Failed to create income transaction" });
    }
  });

  app.delete("/api/income-transactions/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteIncomeTransaction(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting income transaction:", error);
      res.status(500).json({ error: "Failed to delete income transaction" });
    }
  });

  return httpServer;
}

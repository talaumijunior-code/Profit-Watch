import type { IncomeTransaction, InsertIncomeTransaction } from "@shared/schema";

export async function getIncomeTransactions(): Promise<IncomeTransaction[]> {
  const response = await fetch("/api/income-transactions");
  if (!response.ok) {
    throw new Error("Failed to fetch income transactions");
  }
  return response.json();
}

export async function createIncomeTransaction(transaction: InsertIncomeTransaction): Promise<IncomeTransaction> {
  const response = await fetch("/api/income-transactions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(transaction),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to create income transaction");
  }
  return response.json();
}

export async function deleteIncomeTransaction(id: string): Promise<void> {
  const response = await fetch(`/api/income-transactions/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete income transaction");
  }
}

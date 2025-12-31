import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Trash2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getIncomeTransactions, deleteIncomeTransaction } from "@/lib/api";
import { AddIncomeDialog } from "@/components/AddIncomeDialog";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

export default function IncomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: transactions = [], isLoading } = useQuery({
    queryKey: ["income-transactions"],
    queryFn: getIncomeTransactions,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteIncomeTransaction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["income-transactions"] });
      toast({
        title: "Transaction deleted",
        description: "The income transaction has been removed.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.source.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || tx.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Income Stream</h1>
            <p className="text-muted-foreground mt-1">Manage and view detailed income history.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" data-testid="button-export">
                <Download className="h-4 w-4" /> Export
            </Button>
            <AddIncomeDialog />
          </div>
        </div>

        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row gap-4 justify-between">
                    <div>
                        <CardTitle>Transactions</CardTitle>
                        <CardDescription>A list of all your income sources.</CardDescription>
                    </div>
                    <div className="flex gap-2">
                         <div className="relative w-full sm:w-64">
                            <Input 
                              type="search" 
                              placeholder="Search transactions..." 
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              data-testid="input-search"
                            />
                        </div>
                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                            <SelectTrigger className="w-[140px]" data-testid="select-filter">
                                <SelectValue placeholder="Category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Categories</SelectItem>
                                <SelectItem value="contract">Contract</SelectItem>
                                <SelectItem value="employment">Employment</SelectItem>
                                <SelectItem value="investment">Investment</SelectItem>
                                <SelectItem value="product">Product</SelectItem>
                                <SelectItem value="passive">Passive</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">Loading transactions...</p>
                  </div>
                ) : filteredTransactions.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No transactions found</p>
                    {searchTerm || categoryFilter !== "all" ? (
                      <p className="text-xs text-muted-foreground mt-1">Try adjusting your filters</p>
                    ) : (
                      <p className="text-xs text-muted-foreground mt-1">Add your first income to get started</p>
                    )}
                  </div>
                ) : (
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Source</TableHead>
                              <TableHead>Category</TableHead>
                              <TableHead>Date</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead className="text-right">Amount</TableHead>
                              <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {filteredTransactions.map((tx) => (
                              <TableRow key={tx.id} data-testid={`row-transaction-${tx.id}`}>
                                  <TableCell className="font-medium">{tx.source}</TableCell>
                                  <TableCell>
                                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                                          {tx.category}
                                      </span>
                                  </TableCell>
                                  <TableCell className="text-muted-foreground">
                                    {format(new Date(tx.date), "MMM d, yyyy")}
                                  </TableCell>
                                  <TableCell>
                                      <div className="flex items-center gap-2">
                                          <div className={`h-2 w-2 rounded-full ${tx.status === 'Completed' ? 'bg-primary' : 'bg-yellow-500'}`} />
                                          <span className="text-sm">{tx.status}</span>
                                      </div>
                                  </TableCell>
                                  <TableCell className="text-right font-bold text-primary">
                                      +${parseFloat(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                  </TableCell>
                                  <TableCell className="text-right">
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => deleteMutation.mutate(tx.id)}
                                        disabled={deleteMutation.isPending}
                                        data-testid={`button-delete-${tx.id}`}
                                      >
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                      </Button>
                                  </TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
                )}
            </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

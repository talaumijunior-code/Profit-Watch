import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search, Filter, Download } from "lucide-react";

const allTransactions = [
  { id: 1, source: "Freelance Project", date: "2024-06-28", amount: 1200, category: "Contract", status: "Completed" },
  { id: 2, source: "Salary", date: "2024-06-25", amount: 4500, category: "Employment", status: "Completed" },
  { id: 3, source: "Stock Dividend", date: "2024-06-22", amount: 150, category: "Investment", status: "Pending" },
  { id: 4, source: "Consulting", date: "2024-06-20", amount: 800, category: "Contract", status: "Completed" },
  { id: 5, source: "E-book Sales", date: "2024-06-18", amount: 320, category: "Product", status: "Completed" },
  { id: 6, source: "Web Design", date: "2024-06-15", amount: 2100, category: "Contract", status: "Completed" },
  { id: 7, source: "Affiliate Payout", date: "2024-06-10", amount: 450, category: "Passive", status: "Completed" },
  { id: 8, source: "Salary", date: "2024-05-25", amount: 4500, category: "Employment", status: "Completed" },
];

export default function IncomePage() {
  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Income Stream</h1>
            <p className="text-muted-foreground mt-1">Manage and view detailed income history.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" /> Export
            </Button>
            <Button className="gap-2">
                <Plus className="h-4 w-4" /> Add New
            </Button>
          </div>
        </div>

        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row gap-4 justify-between">
                    <div>
                        <CardTitle>Transactions</CardTitle>
                        <CardDescription>A list of all your recent income sources.</CardDescription>
                    </div>
                    <div className="flex gap-2">
                         <div className="relative w-full sm:w-64">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input type="search" placeholder="Search..." className="pl-9" />
                        </div>
                        <Select defaultValue="all">
                            <SelectTrigger className="w-[140px]">
                                <Filter className="mr-2 h-4 w-4" />
                                <SelectValue placeholder="Category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Categories</SelectItem>
                                <SelectItem value="salary">Salary</SelectItem>
                                <SelectItem value="contract">Contract</SelectItem>
                                <SelectItem value="investment">Investment</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Source</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {allTransactions.map((tx) => (
                            <TableRow key={tx.id} className="cursor-pointer hover:bg-muted/50">
                                <TableCell className="font-medium">{tx.source}</TableCell>
                                <TableCell>
                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                                        {tx.category}
                                    </span>
                                </TableCell>
                                <TableCell className="text-muted-foreground">{tx.date}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <div className={`h-2 w-2 rounded-full ${tx.status === 'Completed' ? 'bg-primary' : 'bg-yellow-500'}`} />
                                        <span className="text-sm">{tx.status}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right font-bold text-primary">
                                    +${tx.amount.toLocaleString()}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

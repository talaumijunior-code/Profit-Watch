import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowUpRight, Calendar, TrendingUp, DollarSign, Wallet, Minus } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useQuery } from "@tanstack/react-query";
import { getIncomeTransactions } from "@/lib/api";
import { AddIncomeDialog } from "@/components/AddIncomeDialog";
import { format, subMonths, startOfMonth, endOfMonth } from "date-fns";
import { useMemo } from "react";

export default function Dashboard() {
  const { data: transactions = [], isLoading } = useQuery({
    queryKey: ["income-transactions"],
    queryFn: getIncomeTransactions,
  });

  const stats = useMemo(() => {
    const total = transactions.reduce((sum, tx) => sum + parseFloat(tx.amount), 0);
    const activeStreams = new Set(transactions.map(tx => tx.category)).size;
    
    const now = new Date();
    const sixMonthsAgo = subMonths(now, 6);
    const recentTransactions = transactions.filter(tx => new Date(tx.date) >= sixMonthsAgo);
    
    const monthlyData: { [key: string]: number } = {};
    for (let i = 5; i >= 0; i--) {
      const monthDate = subMonths(now, i);
      const monthKey = format(monthDate, "MMM");
      monthlyData[monthKey] = 0;
    }
    
    recentTransactions.forEach(tx => {
      const monthKey = format(new Date(tx.date), "MMM");
      if (monthKey in monthlyData) {
        monthlyData[monthKey] += parseFloat(tx.amount);
      }
    });
    
    const incomeData = Object.entries(monthlyData).map(([month, amount]) => ({
      month,
      amount: Math.round(amount),
    }));
    
    const monthlyAverage = total > 0 && transactions.length > 0 
      ? total / Math.min(6, new Set(transactions.map(tx => format(new Date(tx.date), "yyyy-MM"))).size)
      : 0;
    
    return {
      total,
      monthlyAverage,
      activeStreams,
      incomeData,
      recentTransactions: transactions.slice(0, 5),
    };
  }, [transactions]);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Financial Overview</h1>
            <p className="text-muted-foreground mt-1">Track your income streams and financial health.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 shadow-sm hover:shadow-md transition-all border-destructive/20 hover:border-destructive/50 text-destructive hover:bg-destructive/5" data-testid="button-withdraw">
              <Minus className="h-4 w-4" /> Withdraw
            </Button>
            <AddIncomeDialog />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-revenue">
                ${stats.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                All-time earnings
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Average</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-monthly-average">
                ${stats.monthlyAverage.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Last 6 months
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Streams</CardTitle>
              <Wallet className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-active-streams">{stats.activeStreams}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Revenue categories
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Transactions</CardTitle>
              <Calendar className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-transaction-count">{transactions.length}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Total recorded
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-7">
          <Card className="col-span-4 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                    <CardTitle>Income Trend</CardTitle>
                    <CardDescription>Monthly revenue over the last 6 months</CardDescription>
                </div>
                <Tabs defaultValue="6m" className="w-[200px]">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="6m">6 Months</TabsTrigger>
                    <TabsTrigger value="1y">1 Year</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent className="pl-2">
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stats.incomeData}>
                    <defs>
                      <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis 
                        dataKey="month" 
                        stroke="#888888" 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false} 
                    />
                    <YAxis 
                        stroke="#888888" 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false} 
                        tickFormatter={(value) => `$${value}`} 
                    />
                    <Tooltip 
                        contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))', 
                            borderColor: 'hsl(var(--border))', 
                            borderRadius: '8px',
                            boxShadow: 'var(--shadow-lg)'
                        }}
                        itemStyle={{ color: 'hsl(var(--foreground))' }}
                    />
                    <Area 
                        type="monotone" 
                        dataKey="amount" 
                        stroke="hsl(var(--primary))" 
                        strokeWidth={2}
                        fillOpacity={1} 
                        fill="url(#colorIncome)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          <Card className="col-span-3 shadow-sm">
             <CardHeader>
              <CardTitle>Recent Income</CardTitle>
              <CardDescription>Latest 5 transactions</CardDescription>
            </CardHeader>
            <CardContent>
                {stats.recentTransactions.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground text-sm">No transactions yet</p>
                    <p className="text-xs text-muted-foreground mt-1">Add your first income to get started</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-6">
                        {stats.recentTransactions.map((tx) => (
                            <div key={tx.id} className="flex items-center justify-between group" data-testid={`transaction-${tx.id}`}>
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                                        <DollarSign className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium leading-none">{tx.source}</p>
                                        <p className="text-xs text-muted-foreground mt-1">{tx.category}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-foreground">+${parseFloat(tx.amount).toLocaleString()}</p>
                                    <p className="text-xs text-muted-foreground mt-1">{format(new Date(tx.date), "MMM d, yyyy")}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Button variant="outline" className="w-full mt-6" size="sm" data-testid="button-view-all">
                        View All Transactions
                    </Button>
                  </>
                )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

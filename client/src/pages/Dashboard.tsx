import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowUpRight, Plus, Calendar, Filter, TrendingUp, DollarSign, Wallet, Minus } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Area, AreaChart, CartesianGrid } from "recharts";

// Mock Data
const incomeData = [
  { month: "Jan", amount: 4500 },
  { month: "Feb", amount: 5200 },
  { month: "Mar", amount: 4800 },
  { month: "Apr", amount: 6100 },
  { month: "May", amount: 5900 },
  { month: "Jun", amount: 7200 },
];

const recentTransactions = [
  { id: 1, source: "Freelance Project", date: "2024-06-28", amount: 1200, category: "Contract", status: "Completed" },
  { id: 2, source: "Salary", date: "2024-06-25", amount: 4500, category: "Employment", status: "Completed" },
  { id: 3, source: "Stock Dividend", date: "2024-06-22", amount: 150, category: "Investment", status: "Pending" },
  { id: 4, source: "Consulting", date: "2024-06-20", amount: 800, category: "Contract", status: "Completed" },
  { id: 5, source: "E-book Sales", date: "2024-06-18", amount: 320, category: "Product", status: "Completed" },
];

export default function Dashboard() {
  const [period, setPeriod] = useState("6m");

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Financial Overview</h1>
            <p className="text-muted-foreground mt-1">Track your income streams and financial health.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 shadow-sm hover:shadow-md transition-all border-destructive/20 hover:border-destructive/50 text-destructive hover:bg-destructive/5">
              <Minus className="h-4 w-4" /> Withdraw
            </Button>
            <Button className="gap-2 shadow-lg hover:shadow-xl transition-all">
              <Plus className="h-4 w-4" /> Add Income
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$33,700</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center text-primary">
                <ArrowUpRight className="h-3 w-3 mr-1" /> +12.5% from last month
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Average</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$5,616</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center text-green-600">
                 +4% from last year
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Streams</CardTitle>
              <Wallet className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
              <p className="text-xs text-muted-foreground mt-1">
                Salary, Contract, Investments
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Next Payout</CardTitle>
              <Calendar className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">July 1</div>
              <p className="text-xs text-muted-foreground mt-1">
                Estimated $4,500
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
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
                  <AreaChart data={incomeData}>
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
                <div className="space-y-6">
                    {recentTransactions.map((tx) => (
                        <div key={tx.id} className="flex items-center justify-between group">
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
                                <p className="text-sm font-bold text-foreground">+${tx.amount.toLocaleString()}</p>
                                <p className="text-xs text-muted-foreground mt-1">{tx.date}</p>
                            </div>
                        </div>
                    ))}
                </div>
                 <Button variant="outline" className="w-full mt-6" size="sm">
                    View All Transactions
                </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

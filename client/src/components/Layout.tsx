import { Link, useLocation } from "wouter";
import { LayoutDashboard, Wallet, PieChart, Settings, Plus, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background flex w-full">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-card">
        <div className="p-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
            <h1 className="text-xl font-bold text-foreground">Prosper</h1>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <Link href="/">
            <Button
              variant={location === "/" ? "secondary" : "ghost"}
              className="w-full justify-start gap-3 h-10"
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Button>
          </Link>
          <Link href="/income">
            <Button
              variant={location === "/income" ? "secondary" : "ghost"}
              className="w-full justify-start gap-3 h-10"
            >
              <Wallet className="h-4 w-4" />
              Income Stream
            </Button>
          </Link>
          <Link href="/reports">
            <Button
              variant={location === "/reports" ? "secondary" : "ghost"}
              className="w-full justify-start gap-3 h-10"
            >
              <PieChart className="h-4 w-4" />
              Reports
            </Button>
          </Link>
        </nav>

        <div className="p-4 border-t border-border">
          <div className="bg-primary/5 rounded-xl p-4">
            <h4 className="font-medium text-sm text-primary mb-1">Pro Plan</h4>
            <p className="text-xs text-muted-foreground mb-3">Unlock advanced analytics</p>
            <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Upgrade
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm flex items-center justify-between px-6 sticky top-0 z-10">
          <h2 className="text-lg font-medium">
            {location === "/" ? "Dashboard" : location === "/income" ? "Income Stream" : "Reports"}
          </h2>
          <div className="flex items-center gap-4">
             <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
               JD
             </div>
          </div>
        </header>
        <div className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}

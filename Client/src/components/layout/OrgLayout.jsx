import { Link, useLocation } from "react-router-dom";
import { Building2, LayoutDashboard, PlusCircle, FileText, Users, Settings, Bell, LogOut, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/org/dashboard" },
    { icon: PlusCircle, label: "Create Scholarship", href: "/org/create" },
    { icon: FileText, label: "My Scholarships", href: "/org/scholarships" },
    { icon: Users, label: "Applications", href: "/org/applications" },
    { icon: Settings, label: "Settings", href: "/org/settings" },
];
const OrgLayout = ({ children }) => {
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    return (<div className="min-h-screen bg-background flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (<div className="fixed inset-0 bg-foreground/50 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)}/>)}

      {/* Sidebar */}
      <aside className={cn("fixed lg:static inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground transform transition-transform duration-200", isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-sidebar-border">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
                <Building2 className="w-6 h-6 text-sidebar-primary-foreground"/>
              </div>
              <div>
                <span className="text-lg font-bold block leading-tight">ScholarPath</span>
                <span className="text-xs text-sidebar-foreground/60">Organization</span>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (<Link key={item.href} to={item.href} className={cn("flex items-center gap-3 px-4 py-3 rounded-lg transition-colors", isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground")} onClick={() => setIsSidebarOpen(false)}>
                  <item.icon className="w-5 h-5"/>
                  <span>{item.label}</span>
                </Link>);
        })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-sidebar-border">
            <Button variant="ghost" className="w-full justify-start text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50" asChild>
              <Link to="/login">
                <LogOut className="w-5 h-5 mr-3"/>
                Sign Out
              </Link>
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 lg:px-6">
          <button className="lg:hidden p-2 hover:bg-secondary rounded-lg" onClick={() => setIsSidebarOpen(true)}>
            <Menu className="w-6 h-6"/>
          </button>

          <div className="flex items-center gap-4 ml-auto">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5"/>
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"/>
            </Button>
            <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-semibold">
              TF
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>);
};
export default OrgLayout;

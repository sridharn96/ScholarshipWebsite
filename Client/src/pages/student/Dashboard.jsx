import StudentLayout from "@/components/layout/StudentLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Clock, CheckCircle, DollarSign, ArrowRight, TrendingUp, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
// Mock data
const stats = [
    { label: "Applications", value: "5", icon: FileText, color: "text-status-submitted" },
    { label: "Under Review", value: "2", icon: Clock, color: "text-status-review" },
    { label: "Approved", value: "1", icon: CheckCircle, color: "text-status-approved" },
    { label: "Total Won", value: "$15,000", icon: DollarSign, color: "text-scholarship-success" },
];
const recentApplications = [
    { id: "1", scholarship: "Tech Innovation Scholarship", org: "Silicon Valley Foundation", status: "Under Review", date: "Jan 5, 2026", amount: "$25,000" },
    { id: "2", scholarship: "Future Healthcare Leaders", org: "Medical Education Trust", status: "Approved", date: "Dec 28, 2025", amount: "$15,000" },
    { id: "3", scholarship: "Creative Arts Excellence", org: "National Arts Council", status: "Submitted", date: "Dec 20, 2025", amount: "$10,000" },
];
const upcomingDeadlines = [
    { id: "1", title: "Women in Engineering Scholarship", deadline: "Jan 30, 2026", daysLeft: 20 },
    { id: "2", title: "Tech Innovation Scholarship", deadline: "Mar 15, 2026", daysLeft: 64 },
    { id: "3", title: "Global Business Scholarship", deadline: "Mar 30, 2026", daysLeft: 79 },
];
const getStatusVariant = (status) => {
    switch (status) {
        case "Submitted": return "submitted";
        case "Under Review": return "review";
        case "Approved": return "approved";
        case "Rejected": return "rejected";
        case "Funded": return "funded";
        default: return "secondary";
    }
};
const StudentDashboard = () => {
    return (<StudentLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Welcome back, John! 👋</h1>
            <p className="text-muted-foreground">Here's what's happening with your scholarship applications</p>
          </div>
          <Button variant="gold" asChild>
            <Link to="/scholarships">
              Find Scholarships
              <ArrowRight className="w-4 h-4 ml-2"/>
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (<Card key={stat.label}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-secondary flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="w-6 h-6"/>
                  </div>
                </div>
              </CardContent>
            </Card>))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Applications */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Applications</CardTitle>
                <CardDescription>Your latest scholarship applications</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/student/applications">View all</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentApplications.map((app) => (<div key={app.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{app.scholarship}</p>
                      <p className="text-sm text-muted-foreground">{app.org}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right hidden sm:block">
                        <p className="font-semibold text-accent">{app.amount}</p>
                        <p className="text-xs text-muted-foreground">{app.date}</p>
                      </div>
                      <Badge variant={getStatusVariant(app.status)}>
                        {app.status}
                      </Badge>
                    </div>
                  </div>))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Deadlines */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent"/>
                Upcoming Deadlines
              </CardTitle>
              <CardDescription>Don't miss these opportunities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingDeadlines.map((deadline) => (<div key={deadline.id} className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground text-sm truncate">{deadline.title}</p>
                      <p className="text-xs text-muted-foreground">{deadline.deadline}</p>
                    </div>
                    <Badge variant={deadline.daysLeft <= 14 ? "destructive" : "secondary"}>
                      {deadline.daysLeft}d left
                    </Badge>
                  </div>))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile Completion */}
        <Card className="border-accent/50 bg-accent/5">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-accent"/>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Complete your profile</h3>
                  <p className="text-sm text-muted-foreground">A complete profile increases your chances of matching with scholarships</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-2xl font-bold text-accent">75%</p>
                  <p className="text-xs text-muted-foreground">Profile complete</p>
                </div>
                <Button variant="outline" asChild>
                  <Link to="/student/profile">Complete Profile</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </StudentLayout>);
};
export default StudentDashboard;

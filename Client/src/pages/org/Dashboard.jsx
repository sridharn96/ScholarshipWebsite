import OrgLayout from "@/components/layout/OrgLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Users, DollarSign, TrendingUp, ArrowRight, PlusCircle, Eye } from "lucide-react";
import { Link } from "react-router-dom";
// Mock data
const stats = [
    { label: "Active Scholarships", value: "3", icon: FileText, trend: "+1 this month" },
    { label: "Total Applications", value: "127", icon: Users, trend: "+23 this week" },
    { label: "Amount Funded", value: "$75,000", icon: DollarSign, trend: "5 students" },
    { label: "Approval Rate", value: "24%", icon: TrendingUp, trend: "Above average" },
];
const activeScholarships = [
    { id: "1", title: "Tech Innovation Scholarship", applications: 45, deadline: "Mar 15, 2026", amount: "$25,000", status: "Active" },
    { id: "2", title: "Women in Engineering Award", applications: 62, deadline: "Jan 30, 2026", amount: "$20,000", status: "Active" },
    { id: "3", title: "STEM Excellence Grant", applications: 20, deadline: "Apr 01, 2026", amount: "$15,000", status: "Draft" },
];
const recentApplications = [
    { id: "1", student: "Sarah Johnson", scholarship: "Tech Innovation Scholarship", date: "Jan 9, 2026", status: "Pending" },
    { id: "2", student: "Michael Chen", scholarship: "Women in Engineering Award", date: "Jan 8, 2026", status: "Reviewed" },
    { id: "3", student: "Emily Davis", scholarship: "Tech Innovation Scholarship", date: "Jan 7, 2026", status: "Pending" },
    { id: "4", student: "James Wilson", scholarship: "STEM Excellence Grant", date: "Jan 6, 2026", status: "Approved" },
];
const OrgDashboard = () => {
    return (<OrgLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Organization Dashboard</h1>
            <p className="text-muted-foreground">Manage your scholarships and review applications</p>
          </div>
          <Button variant="gold" asChild>
            <Link to="/org/create">
              <PlusCircle className="w-4 h-4 mr-2"/>
              Create Scholarship
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (<Card key={stat.label}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-accent"/>
                  </div>
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-xs text-scholarship-success mt-1">{stat.trend}</p>
              </CardContent>
            </Card>))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Active Scholarships */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Your Scholarships</CardTitle>
                <CardDescription>Manage and monitor your scholarship programs</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/org/scholarships">View all</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeScholarships.map((scholarship) => (<div key={scholarship.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{scholarship.title}</p>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span>{scholarship.applications} applications</span>
                        <span>•</span>
                        <span>{scholarship.deadline}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={scholarship.status === "Active" ? "approved" : "secondary"}>
                        {scholarship.status}
                      </Badge>
                      <Button variant="ghost" size="icon" asChild>
                        <Link to={`/org/scholarships/${scholarship.id}`}>
                          <Eye className="w-4 h-4"/>
                        </Link>
                      </Button>
                    </div>
                  </div>))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Applications */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Applications</CardTitle>
                <CardDescription>Latest student applications to review</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/org/applications">View all</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentApplications.map((app) => (<div key={app.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
                        {app.student.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground">{app.student}</p>
                        <p className="text-sm text-muted-foreground truncate">{app.scholarship}</p>
                      </div>
                    </div>
                    <Badge variant={app.status === "Approved" ? "approved" :
                app.status === "Reviewed" ? "review" : "submitted"}>
                      {app.status}
                    </Badge>
                  </div>))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="border-accent/50 bg-accent/5">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-foreground">Ready to make a difference?</h3>
                <p className="text-sm text-muted-foreground">Create a new scholarship and start receiving applications from qualified students</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" asChild>
                  <Link to="/org/applications">Review Applications</Link>
                </Button>
                <Button variant="gold" asChild>
                  <Link to="/org/create">
                    Create Scholarship
                    <ArrowRight className="w-4 h-4 ml-2"/>
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </OrgLayout>);
};
export default OrgDashboard;

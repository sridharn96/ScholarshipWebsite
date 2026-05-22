import StudentLayout from "@/components/layout/StudentLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Search, Eye, Calendar, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
// Mock data
const applications = [
    { id: "1", scholarship: "Tech Innovation Scholarship", org: "Silicon Valley Foundation", status: "Under Review", date: "Jan 5, 2026", amount: "$25,000", deadline: "Mar 15, 2026" },
    { id: "2", scholarship: "Future Healthcare Leaders", org: "Medical Education Trust", status: "Approved", date: "Dec 28, 2025", amount: "$15,000", deadline: "Feb 1, 2026" },
    { id: "3", scholarship: "Creative Arts Excellence", org: "National Arts Council", status: "Submitted", date: "Dec 20, 2025", amount: "$10,000", deadline: "Jan 30, 2026" },
    { id: "4", scholarship: "Women in Engineering Award", org: "Tech Diversity Foundation", status: "Rejected", date: "Nov 15, 2025", amount: "$20,000", deadline: "Dec 15, 2025" },
    { id: "5", scholarship: "STEM Excellence Grant", org: "Science Foundation", status: "Funded", date: "Oct 10, 2025", amount: "$12,000", deadline: "Nov 1, 2025" },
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
const StudentApplications = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const filteredApplications = applications.filter(app => {
        const matchesSearch = app.scholarship.toLowerCase().includes(searchTerm.toLowerCase()) ||
            app.org.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === "all" || app.status.toLowerCase().replace(" ", "-") === statusFilter;
        return matchesSearch && matchesStatus;
    });
    return (<StudentLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">My Applications</h1>
          <p className="text-muted-foreground">Track and manage your scholarship applications</p>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"/>
                <Input placeholder="Search applications..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10"/>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by status"/>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="under-review">Under Review</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="funded">Funded</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Applications List */}
        <div className="space-y-4">
          {filteredApplications.length === 0 ? (<Card>
              <CardContent className="p-12 text-center">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4"/>
                <h3 className="text-lg font-semibold text-foreground mb-2">No applications found</h3>
                <p className="text-muted-foreground mb-4">Try adjusting your search or filters</p>
                <Button variant="gold" asChild>
                  <Link to="/scholarships">Browse Scholarships</Link>
                </Button>
              </CardContent>
            </Card>) : (filteredApplications.map((app) => (<Card key={app.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-foreground text-lg">{app.scholarship}</h3>
                          <p className="text-muted-foreground">{app.org}</p>
                        </div>
                        <Badge variant={getStatusVariant(app.status)} className="md:hidden">
                          {app.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-3">
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4"/>
                          <span className="font-medium text-accent">{app.amount}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4"/>
                          <span>Applied: {app.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={getStatusVariant(app.status)} className="hidden md:inline-flex">
                        {app.status}
                      </Badge>
                      <Button variant="outline" size="sm" asChild>
                        <Link to={`/scholarship/${app.id}`}>
                          <Eye className="w-4 h-4 mr-2"/>
                          View Details
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>)))}
        </div>
      </div>
    </StudentLayout>);
};
export default StudentApplications;

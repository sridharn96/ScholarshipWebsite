import OrgLayout from "@/components/layout/OrgLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Eye, CheckCircle, XCircle, Calendar, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
// Mock data
const applications = [
    {
        id: "1",
        student: "Sarah Johnson",
        email: "sarah@email.com",
        scholarship: "Tech Innovation Scholarship",
        date: "Jan 9, 2026",
        status: "Pending",
        gpa: "3.85"
    },
    {
        id: "2",
        student: "Michael Chen",
        email: "michael@email.com",
        scholarship: "Women in Engineering Award",
        date: "Jan 8, 2026",
        status: "Reviewed",
        gpa: "3.92"
    },
    {
        id: "3",
        student: "Emily Davis",
        email: "emily@email.com",
        scholarship: "Tech Innovation Scholarship",
        date: "Jan 7, 2026",
        status: "Pending",
        gpa: "3.78"
    },
    {
        id: "4",
        student: "James Wilson",
        email: "james@email.com",
        scholarship: "STEM Excellence Grant",
        date: "Jan 6, 2026",
        status: "Approved",
        gpa: "3.95"
    },
    {
        id: "5",
        student: "Lisa Anderson",
        email: "lisa@email.com",
        scholarship: "Tech Innovation Scholarship",
        date: "Jan 5, 2026",
        status: "Rejected",
        gpa: "3.45"
    },
];
const getStatusVariant = (status) => {
    switch (status) {
        case "Pending": return "submitted";
        case "Reviewed": return "review";
        case "Approved": return "approved";
        case "Rejected": return "rejected";
        default: return "secondary";
    }
};
const OrgApplications = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [scholarshipFilter, setScholarshipFilter] = useState("all");
    const filteredApplications = applications.filter(app => {
        const matchesSearch = app.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
            app.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === "all" || app.status.toLowerCase() === statusFilter;
        const matchesScholarship = scholarshipFilter === "all" || app.scholarship === scholarshipFilter;
        return matchesSearch && matchesStatus && matchesScholarship;
    });
    const handleApprove = (id) => {
        toast.success("Application approved successfully");
    };
    const handleReject = (id) => {
        toast.success("Application rejected");
    };
    return (<OrgLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Applications</h1>
          <p className="text-muted-foreground">Review and manage student applications</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-foreground">{applications.length}</p>
              <p className="text-sm text-muted-foreground">Total Applications</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-status-submitted">{applications.filter(a => a.status === "Pending").length}</p>
              <p className="text-sm text-muted-foreground">Pending Review</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-status-approved">{applications.filter(a => a.status === "Approved").length}</p>
              <p className="text-sm text-muted-foreground">Approved</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-status-rejected">{applications.filter(a => a.status === "Rejected").length}</p>
              <p className="text-sm text-muted-foreground">Rejected</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"/>
                <Input placeholder="Search by name or email..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10"/>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="Status"/>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="reviewed">Reviewed</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Select value={scholarshipFilter} onValueChange={setScholarshipFilter}>
                <SelectTrigger className="w-full md:w-56">
                  <SelectValue placeholder="Scholarship"/>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Scholarships</SelectItem>
                  <SelectItem value="Tech Innovation Scholarship">Tech Innovation</SelectItem>
                  <SelectItem value="Women in Engineering Award">Women in Engineering</SelectItem>
                  <SelectItem value="STEM Excellence Grant">STEM Excellence</SelectItem>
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
                <p className="text-muted-foreground">Try adjusting your search or filters</p>
              </CardContent>
            </Card>) : (filteredApplications.map((app) => (<Card key={app.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                        {app.student.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{app.student}</h3>
                        <p className="text-sm text-muted-foreground">{app.email}</p>
                        <p className="text-sm text-muted-foreground mt-1">{app.scholarship}</p>
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>GPA: <span className="font-medium text-foreground">{app.gpa}</span></span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4"/>
                          {app.date}
                        </span>
                      </div>
                      <Badge variant={getStatusVariant(app.status)}>
                        {app.status}
                      </Badge>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link to={`/org/applications/${app.id}`}>
                            <Eye className="w-4 h-4 mr-2"/>
                            Review
                          </Link>
                        </Button>
                        {app.status === "Pending" && (<>
                            <Button variant="outline" size="sm" className="text-scholarship-success border-scholarship-success hover:bg-scholarship-success hover:text-white" onClick={() => handleApprove(app.id)}>
                              <CheckCircle className="w-4 h-4"/>
                            </Button>
                            <Button variant="outline" size="sm" className="text-destructive border-destructive hover:bg-destructive hover:text-white" onClick={() => handleReject(app.id)}>
                              <XCircle className="w-4 h-4"/>
                            </Button>
                          </>)}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>)))}
        </div>
      </div>
    </OrgLayout>);
};
export default OrgApplications;

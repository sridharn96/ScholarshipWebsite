import OrgLayout from "@/components/layout/OrgLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlusCircle, Search, Eye, Edit, Trash2, Calendar, DollarSign, Users, MoreVertical } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
// Mock data
const scholarships = [
    {
        id: "1",
        title: "Tech Innovation Scholarship",
        status: "Active",
        applications: 45,
        slots: 10,
        amount: "$25,000",
        deadline: "Mar 15, 2026",
        category: "Technology"
    },
    {
        id: "2",
        title: "Women in Engineering Award",
        status: "Active",
        applications: 62,
        slots: 15,
        amount: "$20,000",
        deadline: "Jan 30, 2026",
        category: "Engineering"
    },
    {
        id: "3",
        title: "STEM Excellence Grant",
        status: "Draft",
        applications: 0,
        slots: 20,
        amount: "$15,000",
        deadline: "Apr 01, 2026",
        category: "Science"
    },
    {
        id: "4",
        title: "Future Leaders Program",
        status: "Closed",
        applications: 89,
        slots: 5,
        amount: "$30,000",
        deadline: "Dec 15, 2025",
        category: "Business"
    },
];
const getStatusVariant = (status) => {
    switch (status) {
        case "Active": return "approved";
        case "Draft": return "secondary";
        case "Closed": return "review";
        default: return "secondary";
    }
};
const OrgScholarships = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const filteredScholarships = scholarships.filter(s => {
        const matchesSearch = s.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === "all" || s.status.toLowerCase() === statusFilter;
        return matchesSearch && matchesStatus;
    });
    const handleDelete = (id) => {
        toast.success("Scholarship deleted successfully");
    };
    return (<OrgLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">My Scholarships</h1>
            <p className="text-muted-foreground">Manage and monitor your scholarship programs</p>
          </div>
          <Button variant="gold" asChild>
            <Link to="/org/create">
              <PlusCircle className="w-4 h-4 mr-2"/>
              Create Scholarship
            </Link>
          </Button>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"/>
                <Input placeholder="Search scholarships..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10"/>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="Filter by status"/>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Scholarships Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredScholarships.length === 0 ? (<Card className="lg:col-span-2">
              <CardContent className="p-12 text-center">
                <PlusCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4"/>
                <h3 className="text-lg font-semibold text-foreground mb-2">No scholarships found</h3>
                <p className="text-muted-foreground mb-4">Create your first scholarship to start receiving applications</p>
                <Button variant="gold" asChild>
                  <Link to="/org/create">Create Scholarship</Link>
                </Button>
              </CardContent>
            </Card>) : (filteredScholarships.map((scholarship) => (<Card key={scholarship.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={getStatusVariant(scholarship.status)}>
                          {scholarship.status}
                        </Badge>
                        <Badge variant="outline">{scholarship.category}</Badge>
                      </div>
                      <h3 className="font-semibold text-foreground text-lg">{scholarship.title}</h3>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4"/>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link to={`/org/scholarships/${scholarship.id}`}>
                            <Eye className="w-4 h-4 mr-2"/>
                            View Details
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link to={`/org/scholarships/${scholarship.id}/edit`}>
                            <Edit className="w-4 h-4 mr-2"/>
                            Edit
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(scholarship.id)}>
                          <Trash2 className="w-4 h-4 mr-2"/>
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <DollarSign className="w-4 h-4"/>
                      <span className="font-medium text-accent">{scholarship.amount}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-4 h-4"/>
                      <span>{scholarship.applications} applications</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4"/>
                      <span>{scholarship.deadline}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-4 h-4"/>
                      <span>{scholarship.slots} slots</span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                    <Button variant="outline" size="sm" className="flex-1" asChild>
                      <Link to={`/org/scholarships/${scholarship.id}`}>
                        <Eye className="w-4 h-4 mr-2"/>
                        View
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1" asChild>
                      <Link to={`/org/applications?scholarship=${scholarship.id}`}>
                        <Users className="w-4 h-4 mr-2"/>
                        Applications
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>)))}
        </div>
      </div>
    </OrgLayout>);
};
export default OrgScholarships;

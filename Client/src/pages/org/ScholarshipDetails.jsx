import { useParams, Link } from "react-router-dom";
import OrgLayout from "@/components/layout/OrgLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Edit, Calendar, DollarSign, Users, GraduationCap, FileText, CheckCircle, Eye } from "lucide-react";
// Mock data
const scholarship = {
    id: "1",
    title: "Tech Innovation Scholarship",
    status: "Active",
    description: "The Tech Innovation Scholarship is designed to support exceptional students pursuing careers in technology and innovation. We believe in nurturing the next generation of tech leaders.",
    amount: "$25,000",
    slots: 10,
    applications: 45,
    deadline: "March 15, 2026",
    category: "Technology",
    educationLevel: "Undergraduate / Graduate",
    location: "United States",
    eligibility: [
        "Must be enrolled in a STEM program",
        "Minimum GPA of 3.5",
        "Demonstrated interest in technology innovation",
        "US citizen or permanent resident",
    ],
    requiredDocs: [
        "Official academic transcripts",
        "Two letters of recommendation",
        "Personal statement (500-800 words)",
        "Resume or CV",
    ],
};
const recentApplicants = [
    { id: "1", name: "Sarah Johnson", email: "sarah@email.com", date: "Jan 9, 2026", status: "Pending" },
    { id: "2", name: "Michael Chen", email: "michael@email.com", date: "Jan 8, 2026", status: "Reviewed" },
    { id: "3", name: "Emily Davis", email: "emily@email.com", date: "Jan 7, 2026", status: "Pending" },
];
const OrgScholarshipDetails = () => {
    const { id } = useParams();
    return (<OrgLayout>
      <div className="space-y-6">
        {/* Back Button */}
        <Link to="/org/scholarships" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4"/>
          Back to Scholarships
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="approved">{scholarship.status}</Badge>
              <Badge variant="outline">{scholarship.category}</Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">{scholarship.title}</h1>
            <p className="text-muted-foreground mt-2">{scholarship.description}</p>
          </div>
          <Button variant="outline" asChild>
            <Link to={`/org/scholarships/${id}/edit`}>
              <Edit className="w-4 h-4 mr-2"/>
              Edit Scholarship
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <DollarSign className="w-6 h-6 text-accent mx-auto mb-2"/>
                  <p className="text-2xl font-bold text-foreground">{scholarship.amount}</p>
                  <p className="text-xs text-muted-foreground">Per Student</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="w-6 h-6 text-accent mx-auto mb-2"/>
                  <p className="text-2xl font-bold text-foreground">{scholarship.applications}</p>
                  <p className="text-xs text-muted-foreground">Applications</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="w-6 h-6 text-accent mx-auto mb-2"/>
                  <p className="text-2xl font-bold text-foreground">{scholarship.slots}</p>
                  <p className="text-xs text-muted-foreground">Available Slots</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Calendar className="w-6 h-6 text-accent mx-auto mb-2"/>
                  <p className="text-lg font-bold text-foreground">Mar 15</p>
                  <p className="text-xs text-muted-foreground">Deadline</p>
                </CardContent>
              </Card>
            </div>

            {/* Eligibility */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-accent"/>
                  Eligibility Criteria
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {scholarship.eligibility.map((item, index) => (<li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-scholarship-success shrink-0 mt-0.5"/>
                      <span className="text-foreground">{item}</span>
                    </li>))}
                </ul>
              </CardContent>
            </Card>

            {/* Required Documents */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-accent"/>
                  Required Documents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {scholarship.requiredDocs.map((doc, index) => (<li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                        <span className="text-sm font-medium text-accent">{index + 1}</span>
                      </div>
                      <span className="text-foreground">{doc}</span>
                    </li>))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Details */}
            <Card>
              <CardHeader>
                <CardTitle>Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Education Level</span>
                  <span className="font-medium text-foreground">{scholarship.educationLevel}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Location</span>
                  <span className="font-medium text-foreground">{scholarship.location}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">Deadline</span>
                  <span className="font-medium text-foreground">{scholarship.deadline}</span>
                </div>
              </CardContent>
            </Card>

            {/* Recent Applicants */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">Recent Applicants</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link to={`/org/applications?scholarship=${id}`}>View all</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentApplicants.map((applicant) => (<div key={applicant.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                          {applicant.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">{applicant.name}</p>
                          <p className="text-xs text-muted-foreground">{applicant.date}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" asChild>
                        <Link to={`/org/applications/${applicant.id}`}>
                          <Eye className="w-4 h-4"/>
                        </Link>
                      </Button>
                    </div>))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </OrgLayout>);
};
export default OrgScholarshipDetails;

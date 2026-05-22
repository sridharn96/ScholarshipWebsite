import { useParams, Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, DollarSign, MapPin, GraduationCap, Users, Building2, FileText, CheckCircle } from "lucide-react";
// Mock scholarship data
const scholarship = {
    id: "1",
    title: "Tech Innovation Scholarship",
    organization: "Silicon Valley Foundation",
    description: "The Tech Innovation Scholarship is designed to support exceptional students pursuing careers in technology and innovation. We believe in nurturing the next generation of tech leaders who will shape the future of our digital world.",
    amount: "$25,000",
    deadline: "March 15, 2026",
    slots: 10,
    applicants: 45,
    category: "Technology",
    education: "Undergraduate / Graduate",
    location: "United States",
    eligibility: [
        "Must be enrolled in a STEM program",
        "Minimum GPA of 3.5",
        "Demonstrated interest in technology innovation",
        "US citizen or permanent resident",
    ],
    requirements: [
        "Official academic transcripts",
        "Two letters of recommendation",
        "Personal statement (500-800 words)",
        "Resume or CV",
        "Portfolio of projects (optional)",
    ],
    benefits: [
        "$25,000 tuition support",
        "Mentorship from industry leaders",
        "Networking opportunities",
        "Internship placement assistance",
    ],
    status: "Open",
};
const ScholarshipDetail = () => {
    const { id } = useParams();
    return (<div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link to="/scholarships" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4"/>
            Back to Scholarships
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Header Card */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <Badge className="mb-3">{scholarship.category}</Badge>
                      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                        {scholarship.title}
                      </h1>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Building2 className="w-4 h-4"/>
                        <span>{scholarship.organization}</span>
                      </div>
                    </div>
                    <Badge variant="approved" className="shrink-0">
                      {scholarship.status}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {scholarship.description}
                  </p>
                </CardContent>
              </Card>

              {/* Eligibility */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-accent"/>
                    Eligibility Criteria
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {scholarship.eligibility.map((item, index) => (<li key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-scholarship-success/20 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle className="w-4 h-4 text-scholarship-success"/>
                        </div>
                        <span className="text-foreground">{item}</span>
                      </li>))}
                  </ul>
                </CardContent>
              </Card>

              {/* Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-accent"/>
                    Required Documents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {scholarship.requirements.map((item, index) => (<li key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-sm font-medium text-accent">{index + 1}</span>
                        </div>
                        <span className="text-foreground">{item}</span>
                      </li>))}
                  </ul>
                </CardContent>
              </Card>

              {/* Benefits */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-accent"/>
                    Scholarship Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {scholarship.benefits.map((item, index) => (<li key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle className="w-4 h-4 text-accent"/>
                        </div>
                        <span className="text-foreground">{item}</span>
                      </li>))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Apply Card */}
              <Card className="sticky top-24">
                <CardContent className="p-6 space-y-6">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-1">Scholarship Amount</p>
                    <p className="text-4xl font-bold text-accent">{scholarship.amount}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-border">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4"/>
                        <span>Deadline</span>
                      </div>
                      <span className="font-medium text-foreground">{scholarship.deadline}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-border">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Users className="w-4 h-4"/>
                        <span>Available Slots</span>
                      </div>
                      <span className="font-medium text-foreground">{scholarship.slots}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-border">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <FileText className="w-4 h-4"/>
                        <span>Applications</span>
                      </div>
                      <span className="font-medium text-foreground">{scholarship.applicants}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-border">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <GraduationCap className="w-4 h-4"/>
                        <span>Education</span>
                      </div>
                      <span className="font-medium text-foreground">{scholarship.education}</span>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4"/>
                        <span>Location</span>
                      </div>
                      <span className="font-medium text-foreground">{scholarship.location}</span>
                    </div>
                  </div>

                  <Button variant="gold" className="w-full h-12 text-lg" asChild>
                    <Link to={`/apply/${id}`}>Apply Now</Link>
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    By applying, you agree to share your profile information with the scholarship provider.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>);
};
export default ScholarshipDetail;

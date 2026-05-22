import { useParams, Link } from "react-router-dom";
import OrgLayout from "@/components/layout/OrgLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, User, GraduationCap, Mail, Phone, MapPin, FileText, CheckCircle, XCircle, Download, Calendar } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
// Mock data
const application = {
    id: "1",
    student: {
        name: "Sarah Johnson",
        email: "sarah.johnson@email.com",
        phone: "+1 (555) 123-4567",
        location: "San Francisco, CA",
        education: "Stanford University",
        major: "Computer Science",
        gpa: "3.85",
        graduationYear: "2026",
    },
    scholarship: "Tech Innovation Scholarship",
    status: "Pending",
    submittedDate: "January 9, 2026",
    essays: {
        personalStatement: "I have always been fascinated by the intersection of technology and social impact. Growing up in a small town with limited access to technology, I witnessed firsthand how the digital divide affects communities. This experience sparked my passion for creating accessible technology solutions...",
        whyDeserve: "I believe I am an exceptional candidate for this scholarship because of my dedication to using technology for positive change. Throughout my academic career, I have maintained a strong GPA while leading multiple community initiatives...",
        futureGoals: "My career goal is to become a software engineer focused on developing accessible technology for underserved communities. After graduation, I plan to join a tech company that prioritizes social impact...",
    },
    documents: [
        { name: "Official Transcript", type: "PDF", size: "1.2 MB" },
        { name: "Letter of Recommendation - Prof. Smith", type: "PDF", size: "0.5 MB" },
        { name: "Letter of Recommendation - Dr. Johnson", type: "PDF", size: "0.4 MB" },
        { name: "Resume", type: "PDF", size: "0.8 MB" },
    ],
};
const OrgApplicationDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [remarks, setRemarks] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);
    const handleApprove = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            toast.success("Application approved successfully! Student has been notified.");
            navigate("/org/applications");
        }, 1500);
    };
    const handleReject = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            toast.success("Application rejected. Student has been notified.");
            navigate("/org/applications");
        }, 1500);
    };
    return (<OrgLayout>
      <div className="space-y-6 max-w-5xl">
        {/* Back Button */}
        <Link to="/org/applications" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4"/>
          Back to Applications
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-semibold">
              {application.student.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">{application.student.name}</h1>
              <p className="text-muted-foreground">{application.scholarship}</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="submitted">{application.status}</Badge>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-4 h-4"/>
                  Submitted: {application.submittedDate}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Essays */}
            <Card>
              <CardHeader>
                <CardTitle>Personal Statement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                  {application.essays.personalStatement}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Why They Deserve This Scholarship</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                  {application.essays.whyDeserve}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Future Goals</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                  {application.essays.futureGoals}
                </p>
              </CardContent>
            </Card>

            {/* Documents */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-accent"/>
                  Submitted Documents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {application.documents.map((doc, index) => (<div key={index} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-accent"/>
                        <div>
                          <p className="font-medium text-foreground">{doc.name}</p>
                          <p className="text-sm text-muted-foreground">{doc.type} • {doc.size}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4 mr-2"/>
                        Download
                      </Button>
                    </div>))}
                </div>
              </CardContent>
            </Card>

            {/* Review Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Review Decision</CardTitle>
                <CardDescription>Add remarks and make your decision</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="remarks">Remarks (Optional)</Label>
                  <Textarea id="remarks" placeholder="Add any notes or feedback for this application..." value={remarks} onChange={(e) => setRemarks(e.target.value)} rows={3}/>
                </div>
                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1 border-scholarship-success text-scholarship-success hover:bg-scholarship-success hover:text-white" onClick={handleApprove} disabled={isProcessing}>
                    <CheckCircle className="w-4 h-4 mr-2"/>
                    {isProcessing ? "Processing..." : "Approve Application"}
                  </Button>
                  <Button variant="outline" className="flex-1 border-destructive text-destructive hover:bg-destructive hover:text-white" onClick={handleReject} disabled={isProcessing}>
                    <XCircle className="w-4 h-4 mr-2"/>
                    {isProcessing ? "Processing..." : "Reject Application"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Student Info */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-accent"/>
                  Student Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground"/>
                  <span className="text-foreground">{application.student.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-muted-foreground"/>
                  <span className="text-foreground">{application.student.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-muted-foreground"/>
                  <span className="text-foreground">{application.student.location}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-accent"/>
                  Academic Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Institution</span>
                  <span className="font-medium text-foreground">{application.student.education}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Major</span>
                  <span className="font-medium text-foreground">{application.student.major}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">GPA</span>
                  <span className="font-medium text-accent">{application.student.gpa}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">Graduation</span>
                  <span className="font-medium text-foreground">{application.student.graduationYear}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </OrgLayout>);
};
export default OrgApplicationDetails;

import OrgLayout from "@/components/layout/OrgLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { FileText, DollarSign, GraduationCap, X, Plus } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
const CreateScholarship = () => {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [eligibilityCriteria, setEligibilityCriteria] = useState([
        "Minimum GPA of 3.0",
    ]);
    const [newCriteria, setNewCriteria] = useState("");
    const [requiredDocs, setRequiredDocs] = useState([
        "Academic Transcripts",
        "Letter of Recommendation",
    ]);
    const [newDoc, setNewDoc] = useState("");
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        amount: "",
        slots: "",
        deadline: "",
        category: "",
        educationLevel: "",
        location: "",
        incomeLimit: "",
    });
    const addCriteria = () => {
        if (newCriteria.trim()) {
            setEligibilityCriteria([...eligibilityCriteria, newCriteria.trim()]);
            setNewCriteria("");
        }
    };
    const removeCriteria = (index) => {
        setEligibilityCriteria(eligibilityCriteria.filter((_, i) => i !== index));
    };
    const addDoc = () => {
        if (newDoc.trim()) {
            setRequiredDocs([...requiredDocs, newDoc.trim()]);
            setNewDoc("");
        }
    };
    const removeDoc = (index) => {
        setRequiredDocs(requiredDocs.filter((_, i) => i !== index));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            toast.success("Scholarship created successfully!");
            navigate("/org/scholarships");
        }, 1500);
    };
    return (<OrgLayout>
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Create Scholarship</h1>
          <p className="text-muted-foreground">Set up a new scholarship program for students</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-accent"/>
                Basic Information
              </CardTitle>
              <CardDescription>General details about the scholarship</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Scholarship Title *</Label>
                <Input id="title" placeholder="e.g., Tech Innovation Scholarship 2026" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea id="description" placeholder="Describe the scholarship, its purpose, and who it's for..." value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={4} required/>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category"/>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                      <SelectItem value="arts">Arts & Humanities</SelectItem>
                      <SelectItem value="science">Science</SelectItem>
                      <SelectItem value="engineering">Engineering</SelectItem>
                      <SelectItem value="general">General</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location Requirement</Label>
                  <Input id="location" placeholder="e.g., United States, California" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })}/>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Financial Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-accent"/>
                Financial Details
              </CardTitle>
              <CardDescription>Scholarship amount and slots</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount per Student ($) *</Label>
                  <Input id="amount" type="number" placeholder="25000" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} required/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slots">Number of Slots *</Label>
                  <Input id="slots" type="number" placeholder="10" value={formData.slots} onChange={(e) => setFormData({ ...formData, slots: e.target.value })} required/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deadline">Application Deadline *</Label>
                  <Input id="deadline" type="date" value={formData.deadline} onChange={(e) => setFormData({ ...formData, deadline: e.target.value })} required/>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Eligibility Criteria */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-accent"/>
                Eligibility Criteria
              </CardTitle>
              <CardDescription>Define who can apply for this scholarship</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="educationLevel">Education Level</Label>
                  <Select value={formData.educationLevel} onValueChange={(v) => setFormData({ ...formData, educationLevel: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select level"/>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high-school">High School</SelectItem>
                      <SelectItem value="undergraduate">Undergraduate</SelectItem>
                      <SelectItem value="graduate">Graduate</SelectItem>
                      <SelectItem value="doctorate">Doctorate</SelectItem>
                      <SelectItem value="all">All Levels</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="incomeLimit">Maximum Family Income</Label>
                  <Select value={formData.incomeLimit} onValueChange={(v) => setFormData({ ...formData, incomeLimit: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="No limit"/>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No Limit</SelectItem>
                      <SelectItem value="30000">Below $30,000</SelectItem>
                      <SelectItem value="50000">Below $50,000</SelectItem>
                      <SelectItem value="75000">Below $75,000</SelectItem>
                      <SelectItem value="100000">Below $100,000</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Additional Eligibility Criteria</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {eligibilityCriteria.map((criteria, index) => (<Badge key={index} variant="secondary" className="gap-1 py-1.5">
                      {criteria}
                      <button type="button" onClick={() => removeCriteria(index)}>
                        <X className="w-3 h-3"/>
                      </button>
                    </Badge>))}
                </div>
                <div className="flex gap-2">
                  <Input placeholder="Add criteria (e.g., Must be a first-generation student)" value={newCriteria} onChange={(e) => setNewCriteria(e.target.value)} onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addCriteria())}/>
                  <Button type="button" variant="outline" onClick={addCriteria}>
                    <Plus className="w-4 h-4"/>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Required Documents */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-accent"/>
                Required Documents
              </CardTitle>
              <CardDescription>Documents applicants need to submit</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2 mb-2">
                {requiredDocs.map((doc, index) => (<Badge key={index} variant="secondary" className="gap-1 py-1.5">
                    {doc}
                    <button type="button" onClick={() => removeDoc(index)}>
                      <X className="w-3 h-3"/>
                    </button>
                  </Badge>))}
              </div>
              <div className="flex gap-2">
                <Input placeholder="Add required document (e.g., Essay, Portfolio)" value={newDoc} onChange={(e) => setNewDoc(e.target.value)} onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addDoc())}/>
                <Button type="button" variant="outline" onClick={addDoc}>
                  <Plus className="w-4 h-4"/>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => navigate("/org/scholarships")}>
              Cancel
            </Button>
            <Button type="submit" variant="gold" disabled={isSubmitting}>
              {isSubmitting ? "Creating..." : "Create Scholarship"}
            </Button>
          </div>
        </form>
      </div>
    </OrgLayout>);
};
export default CreateScholarship;

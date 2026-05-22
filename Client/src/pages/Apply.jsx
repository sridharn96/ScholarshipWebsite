import { useParams, Link, useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, FileText, CheckCircle, AlertCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
const Apply = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        personalStatement: "",
        whyDeserve: "",
        futureGoals: "",
        transcript: null,
        recommendation1: null,
        recommendation2: null,
        resume: null,
        agreeTerms: false,
        agreeShare: false,
    });
    const totalSteps = 3;
    const progress = (step / totalSteps) * 100;
    const handleFileChange = (field) => (e) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, [field]: e.target.files[0] });
        }
    };
    const handleNext = () => {
        if (step < totalSteps) {
            setStep(step + 1);
        }
    };
    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
        }
    };
    const handleSubmit = () => {
        if (!formData.agreeTerms || !formData.agreeShare) {
            toast.error("Please agree to the terms and conditions");
            return;
        }
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            toast.success("Application submitted successfully!");
            navigate("/student/applications");
        }, 2000);
    };
    return (<div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Back Button */}
          <Link to={`/scholarship/${id}`} className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4"/>
            Back to Scholarship
          </Link>

          {/* Progress */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-foreground">Application Progress</h2>
                <span className="text-sm text-muted-foreground">Step {step} of {totalSteps}</span>
              </div>
              <Progress value={progress} className="h-2"/>
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>Essay Questions</span>
                <span>Documents</span>
                <span>Review & Submit</span>
              </div>
            </CardContent>
          </Card>

          {/* Step 1: Essay Questions */}
          {step === 1 && (<Card>
              <CardHeader>
                <CardTitle>Essay Questions</CardTitle>
                <CardDescription>Tell us about yourself and your goals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="personalStatement">Personal Statement (500-800 words)</Label>
                  <Textarea id="personalStatement" placeholder="Tell us about your background, experiences, and what drives you..." value={formData.personalStatement} onChange={(e) => setFormData({ ...formData, personalStatement: e.target.value })} rows={8}/>
                  <p className="text-xs text-muted-foreground text-right">
                    {formData.personalStatement.split(/\s+/).filter(Boolean).length} words
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whyDeserve">Why do you deserve this scholarship? (200-400 words)</Label>
                  <Textarea id="whyDeserve" placeholder="Explain what makes you a strong candidate for this scholarship..." value={formData.whyDeserve} onChange={(e) => setFormData({ ...formData, whyDeserve: e.target.value })} rows={5}/>
                  <p className="text-xs text-muted-foreground text-right">
                    {formData.whyDeserve.split(/\s+/).filter(Boolean).length} words
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="futureGoals">What are your future career goals? (200-400 words)</Label>
                  <Textarea id="futureGoals" placeholder="Describe your career aspirations and how this scholarship will help you achieve them..." value={formData.futureGoals} onChange={(e) => setFormData({ ...formData, futureGoals: e.target.value })} rows={5}/>
                  <p className="text-xs text-muted-foreground text-right">
                    {formData.futureGoals.split(/\s+/).filter(Boolean).length} words
                  </p>
                </div>

                <div className="flex justify-end">
                  <Button variant="gold" onClick={handleNext}>
                    Continue to Documents
                  </Button>
                </div>
              </CardContent>
            </Card>)}

          {/* Step 2: Document Upload */}
          {step === 2 && (<Card>
              <CardHeader>
                <CardTitle>Upload Documents</CardTitle>
                <CardDescription>Please upload the required documents</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {[
                { field: "transcript", label: "Official Transcript", required: true },
                { field: "recommendation1", label: "Letter of Recommendation #1", required: true },
                { field: "recommendation2", label: "Letter of Recommendation #2", required: true },
                { field: "resume", label: "Resume/CV", required: false },
            ].map((doc) => (<div key={doc.field} className="border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <FileText className="w-5 h-5 text-accent"/>
                          <span className="font-medium text-foreground">
                            {doc.label}
                            {doc.required && <span className="text-destructive ml-1">*</span>}
                          </span>
                        </div>
                        {formData[doc.field] && (<CheckCircle className="w-5 h-5 text-scholarship-success"/>)}
                      </div>
                      <div className="flex items-center gap-4">
                        <Input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange(doc.field)} className="flex-1"/>
                      </div>
                      {formData[doc.field] && (<p className="text-sm text-muted-foreground mt-2">
                          Uploaded: {formData[doc.field].name}
                        </p>)}
                    </div>))}
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={handleBack}>
                    Back
                  </Button>
                  <Button variant="gold" onClick={handleNext}>
                    Continue to Review
                  </Button>
                </div>
              </CardContent>
            </Card>)}

          {/* Step 3: Review & Submit */}
          {step === 3 && (<Card>
              <CardHeader>
                <CardTitle>Review & Submit</CardTitle>
                <CardDescription>Please review your application before submitting</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Summary */}
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-secondary/50">
                    <h3 className="font-medium text-foreground mb-2">Essay Questions</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>Personal Statement: {formData.personalStatement.split(/\s+/).filter(Boolean).length} words</p>
                      <p>Why Deserve: {formData.whyDeserve.split(/\s+/).filter(Boolean).length} words</p>
                      <p>Future Goals: {formData.futureGoals.split(/\s+/).filter(Boolean).length} words</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-secondary/50">
                    <h3 className="font-medium text-foreground mb-2">Uploaded Documents</h3>
                    <div className="space-y-2 text-sm">
                      {[
                { field: "transcript", label: "Official Transcript" },
                { field: "recommendation1", label: "Recommendation #1" },
                { field: "recommendation2", label: "Recommendation #2" },
                { field: "resume", label: "Resume/CV" },
            ].map((doc) => (<div key={doc.field} className="flex items-center gap-2">
                          {formData[doc.field] ? (<CheckCircle className="w-4 h-4 text-scholarship-success"/>) : (<AlertCircle className="w-4 h-4 text-muted-foreground"/>)}
                          <span className={formData[doc.field] ? "text-foreground" : "text-muted-foreground"}>
                            {doc.label}
                          </span>
                        </div>))}
                    </div>
                  </div>
                </div>

                {/* Terms */}
                <div className="space-y-4 pt-4 border-t border-border">
                  <div className="flex items-start gap-3">
                    <Checkbox id="agreeTerms" checked={formData.agreeTerms} onCheckedChange={(checked) => setFormData({ ...formData, agreeTerms: checked })}/>
                    <Label htmlFor="agreeTerms" className="text-sm leading-relaxed">
                      I certify that all information provided is accurate and complete. I understand that providing false information may result in disqualification.
                    </Label>
                  </div>

                  <div className="flex items-start gap-3">
                    <Checkbox id="agreeShare" checked={formData.agreeShare} onCheckedChange={(checked) => setFormData({ ...formData, agreeShare: checked })}/>
                    <Label htmlFor="agreeShare" className="text-sm leading-relaxed">
                      I agree to share my profile and application information with the scholarship provider for review purposes.
                    </Label>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={handleBack}>
                    Back
                  </Button>
                  <Button variant="gold" onClick={handleSubmit} disabled={isSubmitting || !formData.agreeTerms || !formData.agreeShare}>
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                  </Button>
                </div>
              </CardContent>
            </Card>)}
        </div>
      </main>
      <Footer />
    </div>);
};
export default Apply;

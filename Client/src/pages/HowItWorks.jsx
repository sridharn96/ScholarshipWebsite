import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserPlus, Search, FileText, CheckCircle, DollarSign, GraduationCap, Building2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
const studentSteps = [
    {
        icon: UserPlus,
        title: "Create Your Profile",
        description: "Sign up and complete your student profile with your education details, achievements, and financial information."
    },
    {
        icon: Search,
        title: "Discover Scholarships",
        description: "Browse through hundreds of scholarships and find the ones that match your profile and eligibility."
    },
    {
        icon: FileText,
        title: "Apply with Ease",
        description: "Submit your applications with just a few clicks. Upload required documents and track your progress."
    },
    {
        icon: CheckCircle,
        title: "Get Approved",
        description: "Organizations review your application. Get notified instantly about your application status."
    },
    {
        icon: DollarSign,
        title: "Receive Funding",
        description: "Once approved, receive your scholarship funds directly to support your educational journey."
    },
];
const orgSteps = [
    {
        icon: Building2,
        title: "Register Your Organization",
        description: "Create your organization account and get verified to start creating scholarships."
    },
    {
        icon: FileText,
        title: "Create Scholarships",
        description: "Set up scholarship programs with custom eligibility criteria, amounts, and requirements."
    },
    {
        icon: Search,
        title: "Receive Applications",
        description: "Students discover your scholarships and submit their applications with all required documents."
    },
    {
        icon: CheckCircle,
        title: "Review & Approve",
        description: "Evaluate applications, review documents, and select the most deserving candidates."
    },
    {
        icon: DollarSign,
        title: "Award Scholarships",
        description: "Disburse funds to selected students and track the impact of your scholarship programs."
    },
];
const HowItWorks = () => {
    return (<div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-b from-secondary/50 to-background">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              How ScholarPath Works
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A simple and transparent process to connect students with scholarship opportunities
            </p>
          </div>
        </section>

        {/* Student Flow */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-accent"/>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">For Students</h2>
                <p className="text-muted-foreground">Your journey to educational funding</p>
              </div>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block"/>

              <div className="space-y-8">
                {studentSteps.map((step, index) => (<div key={index} className="relative flex gap-6">
                    <div className="relative z-10 w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
                      <step.icon className="w-8 h-8 text-accent"/>
                    </div>
                    <Card className="flex-1">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm font-medium text-accent">Step {index + 1}</span>
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </CardContent>
                    </Card>
                  </div>))}
              </div>
            </div>

            <div className="mt-8 text-center">
              <Button variant="gold" size="lg" asChild>
                <Link to="/register">
                  Start as Student
                  <ArrowRight className="w-5 h-5 ml-2"/>
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Organization Flow */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary"/>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">For Organizations</h2>
                <p className="text-muted-foreground">Make an impact through scholarships</p>
              </div>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block"/>

              <div className="space-y-8">
                {orgSteps.map((step, index) => (<div key={index} className="relative flex gap-6">
                    <div className="relative z-10 w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <step.icon className="w-8 h-8 text-primary"/>
                    </div>
                    <Card className="flex-1">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm font-medium text-primary">Step {index + 1}</span>
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </CardContent>
                    </Card>
                  </div>))}
              </div>
            </div>

            <div className="mt-8 text-center">
              <Button variant="outline" size="lg" asChild>
                <Link to="/org/register">
                  Register Organization
                  <ArrowRight className="w-5 h-5 ml-2"/>
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-8 md:p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
                <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                  Join thousands of students and organizations already using ScholarPath to make education accessible.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" variant="gold" asChild>
                    <Link to="/register">
                      <GraduationCap className="w-5 h-5 mr-2"/>
                      Student Sign Up
                    </Link>
                  </Button>
                  <Button size="lg" variant="secondary" asChild>
                    <Link to="/org/register">
                      <Building2 className="w-5 h-5 mr-2"/>
                      Organization Sign Up
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>);
};
export default HowItWorks;

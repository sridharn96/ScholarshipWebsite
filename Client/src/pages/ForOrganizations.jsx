import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Users, FileText, BarChart3, Shield, Clock, ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
const features = [
    {
        icon: FileText,
        title: "Easy Scholarship Creation",
        description: "Create and publish scholarships in minutes with our intuitive form builder. Set eligibility criteria, amounts, and deadlines effortlessly."
    },
    {
        icon: Users,
        title: "Qualified Applicants",
        description: "Our smart matching system ensures you receive applications only from students who meet your eligibility criteria."
    },
    {
        icon: BarChart3,
        title: "Comprehensive Analytics",
        description: "Track application statistics, view demographics, and measure the impact of your scholarship programs."
    },
    {
        icon: Shield,
        title: "Document Verification",
        description: "Review and verify student documents securely. Request additional documents if needed."
    },
    {
        icon: Clock,
        title: "Streamlined Review Process",
        description: "Efficient application review workflow with status tracking, notes, and one-click approval or rejection."
    },
    {
        icon: Star,
        title: "Brand Visibility",
        description: "Increase your organization's visibility among students and build your reputation as an education supporter."
    },
];
const stats = [
    { value: "50K+", label: "Students Registered" },
    { value: "500+", label: "Organizations" },
    { value: "$10M+", label: "Scholarships Awarded" },
    { value: "95%", label: "Satisfaction Rate" },
];
const testimonials = [
    {
        quote: "ScholarPath has made it incredibly easy for us to manage our scholarship programs. The application review process is seamless.",
        author: "Sarah Chen",
        role: "Director of Grants",
        org: "Tech Education Foundation"
    },
    {
        quote: "We've been able to reach more qualified students than ever before. The platform's matching system is fantastic.",
        author: "Michael Roberts",
        role: "Program Manager",
        org: "Future Leaders Initiative"
    },
];
const ForOrganizations = () => {
    return (<div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Building2 className="w-8 h-8 text-primary"/>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Empower Students with Your Scholarships
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Join hundreds of organizations using ScholarPath to create, manage, and award scholarships to deserving students.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="gold" size="lg" asChild>
                  <Link to="/org/register">
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2"/>
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/how-it-works">Learn How It Works</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (<div key={index} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</p>
                  <p className="text-sm opacity-80">{stat.label}</p>
                </div>))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Everything You Need to Manage Scholarships
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our platform provides all the tools you need to create impactful scholarship programs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (<Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-accent"/>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Simple Process, Powerful Results
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
            { step: "1", title: "Register", desc: "Create your organization account" },
            { step: "2", title: "Create", desc: "Set up your scholarship programs" },
            { step: "3", title: "Review", desc: "Evaluate student applications" },
            { step: "4", title: "Award", desc: "Select and fund recipients" },
        ].map((item, index) => (<div key={index} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Trusted by Leading Organizations
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {testimonials.map((testimonial, index) => (<Card key={index}>
                  <CardContent className="p-6">
                    <p className="text-foreground italic mb-4">"{testimonial.quote}"</p>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      <p className="text-sm text-accent">{testimonial.org}</p>
                    </div>
                  </CardContent>
                </Card>))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
              <CardContent className="p-8 md:p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
                <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                  Join ScholarPath today and start connecting with talented students who need your support.
                </p>
                <Button size="lg" variant="gold" asChild>
                  <Link to="/org/register">
                    Register Your Organization
                    <ArrowRight className="w-5 h-5 ml-2"/>
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>);
};
export default ForOrganizations;

import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, GraduationCap } from "lucide-react";
const CTASection = () => {
    return (<section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Student CTA */}
          <div className="relative overflow-hidden rounded-3xl bg-primary p-10 text-primary-foreground">
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mb-6">
                <GraduationCap className="w-8 h-8 text-accent"/>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Fund Your Education?
              </h3>
              <p className="text-primary-foreground/80 mb-8 max-w-md">
                Join thousands of students who have found scholarships through our platform. 
                Your journey to educational excellence starts here.
              </p>
              <Button variant="hero" size="lg" asChild>
                <Link to="/register">
                  Sign Up as Student
                  <ArrowRight className="w-5 h-5 ml-2"/>
                </Link>
              </Button>
            </div>
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-accent/10 blur-3xl"/>
            <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full bg-accent/20 blur-2xl"/>
          </div>

          {/* Organization CTA */}
          <div className="relative overflow-hidden rounded-3xl bg-card border-2 border-accent p-10">
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mb-6">
                <Building2 className="w-8 h-8 text-accent"/>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Want to Offer Scholarships?
              </h3>
              <p className="text-muted-foreground mb-8 max-w-md">
                Partner with us to reach qualified students. Our platform makes it easy to 
                create, manage, and award scholarships.
              </p>
              <Button variant="gold" size="lg" asChild>
                <Link to="/org/register">
                  Register Organization
                  <ArrowRight className="w-5 h-5 ml-2"/>
                </Link>
              </Button>
            </div>
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-accent/5 blur-3xl"/>
          </div>
        </div>
      </div>
    </section>);
};
export default CTASection;

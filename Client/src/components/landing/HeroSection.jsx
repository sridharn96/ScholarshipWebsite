import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Search, Users, Award } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
const HeroSection = () => {
    return (<section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Graduation celebration" className="w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60"/>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 text-accent mb-6 animate-fade-in">
            <Award className="w-4 h-4"/>
            <span className="text-sm font-medium">Over $50M in scholarships available</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-slide-up">
            Your Path to 
            <span className="block gradient-text">Educational Excellence</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Connect with thousands of scholarship opportunities from organizations worldwide. 
            Apply once, get matched with scholarships that fit your profile.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Button variant="hero" size="xl" asChild>
              <Link to="/register">
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2"/>
              </Link>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <Link to="/scholarships">
                <Search className="w-5 h-5 mr-2"/>
                Browse Scholarships
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <div>
              <div className="text-3xl font-bold text-accent">10K+</div>
              <div className="text-sm text-primary-foreground/70">Scholarships</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">500+</div>
              <div className="text-sm text-primary-foreground/70">Organizations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">50K+</div>
              <div className="text-sm text-primary-foreground/70">Students Helped</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-10 right-10 hidden lg:block animate-float">
        <div className="bg-card/90 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-border/50">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-scholarship-success/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-scholarship-success"/>
            </div>
            <div>
              <div className="font-semibold text-foreground">New Application</div>
              <div className="text-sm text-muted-foreground">Just now</div>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            Sarah just applied for the Tech Excellence Scholarship
          </div>
        </div>
      </div>
    </section>);
};
export default HeroSection;

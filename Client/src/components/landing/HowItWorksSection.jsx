import { UserPlus, FileText, Search, CheckCircle } from "lucide-react";
const steps = [
    {
        icon: UserPlus,
        step: "01",
        title: "Create Your Profile",
        description: "Sign up and complete your profile with education details, achievements, and preferences.",
    },
    {
        icon: Search,
        step: "02",
        title: "Discover Opportunities",
        description: "Browse scholarships filtered by eligibility, amount, deadline, and more.",
    },
    {
        icon: FileText,
        step: "03",
        title: "Apply with Ease",
        description: "Submit applications with your saved information and required documents.",
    },
    {
        icon: CheckCircle,
        step: "04",
        title: "Track & Get Funded",
        description: "Monitor your application status and receive scholarship awards directly.",
    },
];
const HowItWorksSection = () => {
    return (<section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How It <span className="text-accent">Works</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Get started in minutes and find scholarships that match your profile.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (<div key={step.step} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (<div className="hidden lg:block absolute top-14 left-1/2 w-full h-0.5 bg-border"/>)}
              
              <div className="relative bg-card rounded-2xl p-8 text-center border border-border hover:shadow-lg transition-all duration-300">
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-accent text-accent-foreground text-sm font-bold flex items-center justify-center">
                  {step.step}
                </div>
                
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 mt-4">
                  <step.icon className="w-8 h-8 text-primary"/>
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            </div>))}
        </div>
      </div>
    </section>);
};
export default HowItWorksSection;

import { Search, FileCheck, Bell, Shield, Building2, GraduationCap } from "lucide-react";
const features = [
    {
        icon: Search,
        title: "Smart Matching",
        description: "Our intelligent system matches your profile with scholarships you're eligible for automatically.",
    },
    {
        icon: FileCheck,
        title: "Easy Applications",
        description: "Complete your profile once and apply to multiple scholarships with just a few clicks.",
    },
    {
        icon: Bell,
        title: "Real-time Updates",
        description: "Get instant notifications on application status, deadlines, and new opportunities.",
    },
    {
        icon: Shield,
        title: "Verified Organizations",
        description: "All scholarship providers are verified to ensure legitimate opportunities for students.",
    },
    {
        icon: Building2,
        title: "Organization Dashboard",
        description: "Scholarship providers get powerful tools to manage applications and track funding.",
    },
    {
        icon: GraduationCap,
        title: "Track Progress",
        description: "Monitor all your applications in one place from submission to award.",
    },
];
const FeaturesSection = () => {
    return (<section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need to 
            <span className="text-accent"> Succeed</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            A comprehensive platform designed to make scholarship discovery and application seamless for students and organizations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (<div key={feature.title} className="group p-8 rounded-2xl bg-card border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="w-7 h-7 text-accent"/>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>))}
        </div>
      </div>
    </section>);
};
export default FeaturesSection;

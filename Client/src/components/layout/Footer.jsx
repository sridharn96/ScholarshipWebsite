import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
const Footer = () => {
    return (<footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-accent-foreground"/>
              </div>
              <span className="text-xl font-bold">ScholarPath</span>
            </Link>
            <p className="text-primary-foreground/70 text-sm">
              Connecting students with life-changing scholarship opportunities from organizations worldwide.
            </p>
          </div>

          {/* For Students */}
          <div>
            <h4 className="font-semibold mb-4">For Students</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/scholarships" className="hover:text-primary-foreground transition-colors">Browse Scholarships</Link></li>
              <li><Link to="/register" className="hover:text-primary-foreground transition-colors">Create Account</Link></li>
              <li><Link to="/how-it-works" className="hover:text-primary-foreground transition-colors">How It Works</Link></li>
              <li><Link to="/student/dashboard" className="hover:text-primary-foreground transition-colors">My Applications</Link></li>
            </ul>
          </div>

          {/* For Organizations */}
          <div>
            <h4 className="font-semibold mb-4">For Organizations</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/org/register" className="hover:text-primary-foreground transition-colors">Register Organization</Link></li>
              <li><Link to="/for-organizations" className="hover:text-primary-foreground transition-colors">Why Partner With Us</Link></li>
              <li><Link to="/org/dashboard" className="hover:text-primary-foreground transition-colors">Organization Dashboard</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/help" className="hover:text-primary-foreground transition-colors">Help Center</Link></li>
              <li><Link to="/contact" className="hover:text-primary-foreground transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy" className="hover:text-primary-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary-foreground transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} ScholarPath. All rights reserved.</p>
        </div>
      </div>
    </footer>);
};
export default Footer;

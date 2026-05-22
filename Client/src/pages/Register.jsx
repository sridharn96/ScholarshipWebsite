import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Building2, ArrowLeft, Eye, EyeOff, CheckCircle } from "lucide-react";
import { toast } from "sonner";
const Register = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords don't match");
            return;
        }
        setIsLoading(true);
        // Simulate registration
        setTimeout(() => {
            setIsLoading(false);
            toast.success("Account created successfully!");
            if (role === "student") {
                navigate("/student/dashboard");
            }
            else {
                navigate("/org/dashboard");
            }
        }, 1500);
    };
    if (!role) {
        return (<div className="min-h-screen bg-secondary/30 flex items-center justify-center p-4">
        <Link to="/" className="absolute top-6 left-6 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4"/>
          Back to home
        </Link>

        <div className="w-full max-w-2xl">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-primary-foreground"/>
            </div>
            <span className="text-2xl font-bold text-foreground">ScholarPath</span>
          </div>

          <Card className="shadow-xl border-0">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl">Create Your Account</CardTitle>
              <CardDescription>
                Choose how you'd like to join ScholarPath
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button onClick={() => setRole("student")} className="group p-6 rounded-xl border-2 border-border hover:border-accent bg-card hover:bg-accent/5 transition-all duration-200 text-left">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <GraduationCap className="w-7 h-7 text-accent"/>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">I'm a Student</h3>
                  <p className="text-sm text-muted-foreground">
                    Discover scholarships, submit applications, and track your progress
                  </p>
                </button>

                <button onClick={() => setRole("organization")} className="group p-6 rounded-xl border-2 border-border hover:border-accent bg-card hover:bg-accent/5 transition-all duration-200 text-left">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <Building2 className="w-7 h-7 text-accent"/>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">I'm an Organization</h3>
                  <p className="text-sm text-muted-foreground">
                    Create scholarships, review applications, and support students
                  </p>
                </button>
              </div>

              <div className="mt-6 text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="text-accent hover:underline font-medium">
                  Sign in
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>);
    }
    return (<div className="min-h-screen bg-secondary/30 flex items-center justify-center p-4">
      <button onClick={() => setRole(null)} className="absolute top-6 left-6 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="w-4 h-4"/>
        Change role
      </button>

      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
            <GraduationCap className="w-7 h-7 text-primary-foreground"/>
          </div>
          <span className="text-2xl font-bold text-foreground">ScholarPath</span>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto mb-2 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              {role === "student" ? (<GraduationCap className="w-6 h-6 text-accent"/>) : (<Building2 className="w-6 h-6 text-accent"/>)}
            </div>
            <CardTitle className="text-2xl">
              {role === "student" ? "Student Registration" : "Organization Registration"}
            </CardTitle>
            <CardDescription>
              {role === "student"
            ? "Start your journey to educational funding"
            : "Join our network of scholarship providers"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">
                  {role === "student" ? "Full Name" : "Organization Name"}
                </Label>
                <Input id="name" type="text" placeholder={role === "student" ? "John Doe" : "Tech Foundation Inc."} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="h-12"/>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="your@email.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className="h-12"/>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required className="h-12 pr-12"/>
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPassword ? <EyeOff className="w-5 h-5"/> : <Eye className="w-5 h-5"/>}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input id="confirmPassword" type="password" placeholder="••••••••" value={formData.confirmPassword} onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} required className="h-12"/>
              </div>

              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="w-4 h-4 text-scholarship-success shrink-0 mt-0.5"/>
                <span>By signing up, you agree to our Terms of Service and Privacy Policy</span>
              </div>

              <Button type="submit" variant="gold" className="w-full h-12" disabled={isLoading}>
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-accent hover:underline font-medium">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>);
};
export default Register;

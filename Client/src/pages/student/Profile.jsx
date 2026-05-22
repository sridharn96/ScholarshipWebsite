import StudentLayout from "@/components/layout/StudentLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { User, GraduationCap, Wallet, MapPin, Save, CheckCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
const StudentProfile = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [profile, setProfile] = useState({
        firstName: "John",
        lastName: "Smith",
        email: "john.smith@email.com",
        phone: "+1 (555) 123-4567",
        dateOfBirth: "1998-05-15",
        bio: "Passionate computer science student with a focus on AI and machine learning.",
        education: "undergraduate",
        institution: "Stanford University",
        major: "Computer Science",
        gpa: "3.85",
        graduationYear: "2026",
        income: "30000-50000",
        category: "general",
        state: "California",
        city: "Palo Alto",
        address: "123 University Ave",
    });
    const profileCompletion = 75;
    const handleSave = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            toast.success("Profile updated successfully!");
        }, 1000);
    };
    return (<StudentLayout>
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">My Profile</h1>
            <p className="text-muted-foreground">Manage your personal information and preferences</p>
          </div>
          <Button variant="gold" onClick={handleSave} disabled={isLoading}>
            <Save className="w-4 h-4 mr-2"/>
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </div>

        {/* Profile Completion */}
        <Card className="border-accent/50 bg-accent/5">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-accent"/>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">Profile Completion</h3>
                <p className="text-sm text-muted-foreground">Complete your profile to improve scholarship matches</p>
              </div>
              <span className="text-2xl font-bold text-accent">{profileCompletion}%</span>
            </div>
            <Progress value={profileCompletion} className="h-2"/>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-accent"/>
              Personal Information
            </CardTitle>
            <CardDescription>Your basic personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" value={profile.firstName} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" value={profile.lastName} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth</Label>
                <Input id="dob" type="date" value={profile.dateOfBirth} onChange={(e) => setProfile({ ...profile, dateOfBirth: e.target.value })}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={profile.category} onValueChange={(v) => setProfile({ ...profile, category: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="sc">SC</SelectItem>
                    <SelectItem value="st">ST</SelectItem>
                    <SelectItem value="obc">OBC</SelectItem>
                    <SelectItem value="ews">EWS</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" placeholder="Tell us about yourself..." value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} rows={3}/>
            </div>
          </CardContent>
        </Card>

        {/* Education Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-accent"/>
              Education Details
            </CardTitle>
            <CardDescription>Your academic background</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="education">Education Level</Label>
                <Select value={profile.education} onValueChange={(v) => setProfile({ ...profile, education: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high-school">High School</SelectItem>
                    <SelectItem value="undergraduate">Undergraduate</SelectItem>
                    <SelectItem value="graduate">Graduate</SelectItem>
                    <SelectItem value="doctorate">Doctorate</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="institution">Institution</Label>
                <Input id="institution" value={profile.institution} onChange={(e) => setProfile({ ...profile, institution: e.target.value })}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="major">Major/Field of Study</Label>
                <Input id="major" value={profile.major} onChange={(e) => setProfile({ ...profile, major: e.target.value })}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="gpa">GPA</Label>
                <Input id="gpa" value={profile.gpa} onChange={(e) => setProfile({ ...profile, gpa: e.target.value })}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="gradYear">Expected Graduation Year</Label>
                <Select value={profile.graduationYear} onValueChange={(v) => setProfile({ ...profile, graduationYear: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2025">2025</SelectItem>
                    <SelectItem value="2026">2026</SelectItem>
                    <SelectItem value="2027">2027</SelectItem>
                    <SelectItem value="2028">2028</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="w-5 h-5 text-accent"/>
              Financial Information
            </CardTitle>
            <CardDescription>Your family income details for eligibility</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="income">Annual Family Income</Label>
                <Select value={profile.income} onValueChange={(v) => setProfile({ ...profile, income: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="below-30000">Below $30,000</SelectItem>
                    <SelectItem value="30000-50000">$30,000 - $50,000</SelectItem>
                    <SelectItem value="50000-75000">$50,000 - $75,000</SelectItem>
                    <SelectItem value="75000-100000">$75,000 - $100,000</SelectItem>
                    <SelectItem value="above-100000">Above $100,000</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Location */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-accent"/>
              Location
            </CardTitle>
            <CardDescription>Your current address</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input id="state" value={profile.state} onChange={(e) => setProfile({ ...profile, state: e.target.value })}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" value={profile.city} onChange={(e) => setProfile({ ...profile, city: e.target.value })}/>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address">Street Address</Label>
                <Input id="address" value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })}/>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </StudentLayout>);
};
export default StudentProfile;

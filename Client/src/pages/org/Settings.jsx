import OrgLayout from "@/components/layout/OrgLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Building2, Bell, Shield, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
const OrgSettings = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [settings, setSettings] = useState({
        name: "Tech Foundation Inc.",
        email: "contact@techfoundation.org",
        website: "https://techfoundation.org",
        phone: "+1 (555) 987-6543",
        address: "123 Innovation Drive, San Francisco, CA 94105",
        description: "We are dedicated to supporting the next generation of tech innovators through educational scholarships and mentorship programs.",
        emailNotifications: true,
        applicationAlerts: true,
        weeklyDigest: false,
        twoFactorAuth: false,
    });
    const handleSave = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            toast.success("Settings saved successfully!");
        }, 1000);
    };
    return (<OrgLayout>
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">Manage your organization settings and preferences</p>
          </div>
          <Button variant="gold" onClick={handleSave} disabled={isLoading}>
            <Save className="w-4 h-4 mr-2"/>
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </div>

        {/* Organization Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-accent"/>
              Organization Information
            </CardTitle>
            <CardDescription>Basic information about your organization</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Organization Name</Label>
                <Input id="name" value={settings.name} onChange={(e) => setSettings({ ...settings, name: e.target.value })}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Contact Email</Label>
                <Input id="email" type="email" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input id="website" value={settings.website} onChange={(e) => setSettings({ ...settings, website: e.target.value })}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })}/>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })}/>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Organization Description</Label>
              <Textarea id="description" value={settings.description} onChange={(e) => setSettings({ ...settings, description: e.target.value })} rows={4}/>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-accent"/>
              Notification Preferences
            </CardTitle>
            <CardDescription>Choose how you want to receive updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Email Notifications</p>
                <p className="text-sm text-muted-foreground">Receive email updates about your account</p>
              </div>
              <Switch checked={settings.emailNotifications} onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked })}/>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Application Alerts</p>
                <p className="text-sm text-muted-foreground">Get notified when new applications are submitted</p>
              </div>
              <Switch checked={settings.applicationAlerts} onCheckedChange={(checked) => setSettings({ ...settings, applicationAlerts: checked })}/>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Weekly Digest</p>
                <p className="text-sm text-muted-foreground">Receive a weekly summary of activity</p>
              </div>
              <Switch checked={settings.weeklyDigest} onCheckedChange={(checked) => setSettings({ ...settings, weeklyDigest: checked })}/>
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-accent"/>
              Security
            </CardTitle>
            <CardDescription>Manage your account security settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Two-Factor Authentication</p>
                <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
              </div>
              <Switch checked={settings.twoFactorAuth} onCheckedChange={(checked) => setSettings({ ...settings, twoFactorAuth: checked })}/>
            </div>
            <div className="pt-4 border-t border-border">
              <Button variant="outline">Change Password</Button>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive/50">
          <CardHeader>
            <CardTitle className="text-destructive">Danger Zone</CardTitle>
            <CardDescription>Irreversible actions for your organization</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Delete Organization</p>
                <p className="text-sm text-muted-foreground">Permanently delete your organization and all data</p>
              </div>
              <Button variant="destructive">Delete Organization</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </OrgLayout>);
};
export default OrgSettings;

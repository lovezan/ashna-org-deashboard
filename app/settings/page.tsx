/**
 * Settings page - Manage platform preferences and configuration
 * Route: /settings
 */
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Settings, Bell, Shield, Palette } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-foreground flex items-center gap-3">
          <Settings className="w-6 h-6 text-primary" />
          Settings
        </h1>
        <p className="text-muted-foreground">
          Manage your platform preferences and configuration.
        </p>
      </div>

      {/* General Settings Section */}
      <Card className="border-border/50 shadow-soft">
        <CardHeader>
          <CardTitle className="text-lg font-medium">General</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="schoolName">Institution Name</Label>
            <Input id="schoolName" defaultValue="Ashna School" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="adminEmail">Admin Email</Label>
            <Input id="adminEmail" defaultValue="admin@lincoln.edu" />
          </div>
        </CardContent>
      </Card>

      {/* Notifications Settings Section */}
      <Card className="border-border/50 shadow-soft">
        <CardHeader>
          <CardTitle className="text-lg font-medium flex items-center gap-2">
            <Bell className="w-5 h-5 text-muted-foreground" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Email Notifications Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-sm text-muted-foreground">
                Receive email updates about agent activity
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          {/* Weekly Reports Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Weekly Reports</p>
              <p className="text-sm text-muted-foreground">
                Get weekly usage summaries
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Security Settings Section */}
      <Card className="border-border/50 shadow-soft">
        <CardHeader>
          <CardTitle className="text-lg font-medium flex items-center gap-2">
            <Shield className="w-5 h-5 text-muted-foreground" />
            Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Two-Factor Authentication Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">
                Add an extra layer of security
              </p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      {/* Appearance Settings Section */}
      <Card className="border-border/50 shadow-soft">
        <CardHeader>
          <CardTitle className="text-lg font-medium flex items-center gap-2">
            <Palette className="w-5 h-5 text-muted-foreground" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Dark Mode</p>
              <p className="text-sm text-muted-foreground">
                Toggle dark theme
              </p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button>Save Changes</Button>
        <Button variant="secondary">Cancel</Button>
      </div>
    </div>
  );
}


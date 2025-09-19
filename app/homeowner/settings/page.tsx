import { Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">Manage your account settings and preferences.</p>
        </div>
      </div>

      <Tabs defaultValue="appearance" className="space-y-4">
        <TabsList>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="accessibility">Accessibility</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
        </TabsList>
        <TabsContent value="appearance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize how the website looks for you.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="theme">Theme</Label>
                <select
                  id="theme"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="system">System</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="font-size">Font Size</Label>
                <select
                  id="font-size"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="small">Small</option>
                  <option value="medium" selected>
                    Medium
                  </option>
                  <option value="large">Large</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Reduce Animations</h4>
                  <p className="text-sm text-muted-foreground">Reduce motion for fewer animations.</p>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="reduce-animations" className="h-4 w-4" />
                  <Label htmlFor="reduce-animations" className="sr-only">
                    Reduce Animations
                  </Label>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="accessibility" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Accessibility</CardTitle>
              <CardDescription>Manage accessibility settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Screen Reader Optimization</h4>
                  <p className="text-sm text-muted-foreground">Optimize the site for screen readers.</p>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="screen-reader" className="h-4 w-4" />
                  <Label htmlFor="screen-reader" className="sr-only">
                    Screen Reader Optimization
                  </Label>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">High Contrast Mode</h4>
                  <p className="text-sm text-muted-foreground">Increase contrast for better visibility.</p>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="high-contrast" className="h-4 w-4" />
                  <Label htmlFor="high-contrast" className="sr-only">
                    High Contrast Mode
                  </Label>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Keyboard Navigation</h4>
                  <p className="text-sm text-muted-foreground">Enhanced keyboard navigation.</p>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="keyboard-nav" className="h-4 w-4" defaultChecked />
                  <Label htmlFor="keyboard-nav" className="sr-only">
                    Keyboard Navigation
                  </Label>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="privacy" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Privacy</CardTitle>
              <CardDescription>Manage your privacy settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Profile Visibility</h4>
                  <p className="text-sm text-muted-foreground">Control who can see your profile information.</p>
                </div>
                <div className="flex items-center space-x-2">
                  <select
                    id="profile-visibility"
                    className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="everyone">Everyone</option>
                    <option value="residents">Residents Only</option>
                    <option value="none">Private</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Activity Tracking</h4>
                  <p className="text-sm text-muted-foreground">
                    Allow the system to track your activity for better recommendations.
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="activity-tracking" className="h-4 w-4" defaultChecked />
                  <Label htmlFor="activity-tracking" className="sr-only">
                    Activity Tracking
                  </Label>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Data Sharing</h4>
                  <p className="text-sm text-muted-foreground">
                    Share anonymous usage data to help improve the platform.
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="data-sharing" className="h-4 w-4" defaultChecked />
                  <Label htmlFor="data-sharing" className="sr-only">
                    Data Sharing
                  </Label>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

import React, { useState } from 'react';
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  CreditCard, // Changed Calendar to CreditCard for Billing
  Monitor,
  Save,
  Camera,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label'; // Corrected import for Label
import { Switch } from '../../../components/ui/switch';
import { Textarea } from '../../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Avatar, AvatarImage, AvatarFallback } from '../../../components/ui/avatar';
import { Badge } from '../../../components/ui/badge'; // Corrected import for Badge

interface SettingsPageProps {
  onNavigate: (page: string) => void;
}

export default function SettingsPage({ onNavigate }: SettingsPageProps) {
  const [profileData, setProfileData] = useState({
    firstName: 'Dr. Smith',
    lastName: 'Johnson',
    email: 'dr.smith@mediclinic.com',
    phone: '+1 (555) 123-4567',
    license: 'MD12345678',
    specialty: 'Internal Medicine',
    address: '123 Medical Center Dr, Boston, MA 02101',
    bio: 'Board-certified internal medicine physician with over 10 years of experience in patient care and telemedicine.',
    profileImageUrl: 'https://images.unsplash.com/photo-1615177393114-bd2917a4f74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZG9jdG9yJTIwcG9ydHJhaXQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzU4Mjg4NDA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  });

  const [notifications, setNotifications] = useState({
    emailAppointments: true,
    smsReminders: true,
    pushNotifications: true,
    marketingEmails: false,
    securityAlerts: true,
    systemUpdates: true
  });

  const [preferences, setPreferences] = useState({
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h',
    language: 'English',
    theme: 'light'
  });

  const handleSaveProfile = () => {
    console.log('Profile saved:', profileData);
    // Add toast or alert for user feedback
  };

  const handleSaveNotifications = () => {
    console.log('Notifications saved:', notifications);
    // Add toast or alert for user feedback
  };

  const handleSavePreferences = () => {
    console.log('Preferences saved:', preferences);
    // Add toast or alert for user feedback
  };

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 lg:px-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Settings</h1>
          <p className="text-lg text-gray-600 mt-1">Manage your account settings and preferences</p>
        </div>
        {/* Optional: Add a general save button for all settings if needed */}
        {/* <Button className="bg-blue-600 hover:bg-blue-700">
          <Save className="w-4 h-4 mr-2" />
          Save All Changes
        </Button> */}
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-3 sm:grid-cols-5 h-auto overflow-x-auto justify-start sm:justify-center p-1 bg-gray-100 rounded-lg shadow-sm">
          <TabsTrigger value="profile" className="flex-shrink-0 min-w-[100px] sm:min-w-0">Profile</TabsTrigger>
          <TabsTrigger value="notifications" className="flex-shrink-0 min-w-[100px] sm:min-w-0">Notifications</TabsTrigger>
          <TabsTrigger value="preferences" className="flex-shrink-0 min-w-[100px] sm:min-w-0">Preferences</TabsTrigger>
          <TabsTrigger value="security" className="flex-shrink-0 min-w-[100px] sm:min-w-0">Security</TabsTrigger>
          <TabsTrigger value="billing" className="flex-shrink-0 min-w-[100px] sm:min-w-0">Billing</TabsTrigger>
        </TabsList>

        {/* Profile Settings */}
        <TabsContent value="profile" className="mt-6">
          <Card className="shadow-lg">
            <CardHeader className="border-b pb-4">
              <CardTitle className="flex items-center text-2xl font-semibold text-gray-800">
                <User className="w-6 h-6 mr-3 text-blue-600" />
                Profile Information
              </CardTitle>
              <CardDescription className="text-gray-600 mt-1">Update your personal and professional information</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-8">
              {/* Profile Picture */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-8">
                <Avatar className="w-28 h-28 border-2 border-gray-200 shadow-sm">
                  <AvatarImage src={profileData.profileImageUrl} alt="Profile" />
                  <AvatarFallback className="text-3xl font-medium bg-blue-100 text-blue-700">DS</AvatarFallback>
                </Avatar>
                <div className="text-center sm:text-left">
                  <Button variant="outline" size="sm" className="bg-white hover:bg-gray-50 text-gray-700 border-gray-300">
                    <Camera className="w-4 h-4 mr-2" />
                    Change Photo
                  </Button>
                  <p className="text-sm text-gray-500 mt-2">JPG, GIF or PNG. 1MB max.</p>
                </div>
              </div>

              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</Label>
                  <Input
                    id="firstName"
                    value={profileData.firstName}
                    onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                    className="p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</Label>
                  <Input
                    id="lastName"
                    value={profileData.lastName}
                    onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                    className="p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                    className="p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</Label>
                  <Input
                    id="phone"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    className="p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Professional Information */}
              <div className="border-t pt-8 space-y-6">
                <h3 className="text-xl font-semibold text-gray-800">Professional Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  <div className="space-y-2">
                    <Label htmlFor="license" className="text-sm font-medium text-gray-700">Medical License</Label>
                    <Input
                      id="license"
                      value={profileData.license}
                      onChange={(e) => setProfileData({...profileData, license: e.target.value})}
                      className="p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialty" className="text-sm font-medium text-gray-700">Specialty</Label>
                    <Select value={profileData.specialty} onValueChange={(value) => setProfileData({...profileData, specialty: value})}>
                      <SelectTrigger className="p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                        <SelectValue placeholder="Select a specialty" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Internal Medicine">Internal Medicine</SelectItem>
                        <SelectItem value="Family Medicine">Family Medicine</SelectItem>
                        <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                        <SelectItem value="Cardiology">Cardiology</SelectItem>
                        <SelectItem value="Dermatology">Dermatology</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address" className="text-sm font-medium text-gray-700">Practice Address</Label>
                <Input
                  id="address"
                  value={profileData.address}
                  onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                  className="p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio" className="text-sm font-medium text-gray-700">Professional Bio</Label>
                <Textarea
                  id="bio"
                  value={profileData.bio}
                  onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                  rows={5}
                  className="p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <Button onClick={handleSaveProfile} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md shadow-md transition-colors duration-200">
                <Save className="w-4 h-4 mr-2" />
                Save Profile
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications" className="mt-6">
          <Card className="shadow-lg">
            <CardHeader className="border-b pb-4">
              <CardTitle className="flex items-center text-2xl font-semibold text-gray-800">
                <Bell className="w-6 h-6 mr-3 text-purple-600" />
                Notification Preferences
              </CardTitle>
              <CardDescription className="text-gray-600 mt-1">Choose how you want to be notified</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="space-y-6">
                {Object.entries(notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between py-3 border-b last:border-b-0">
                    <div className="space-y-0.5">
                      <Label htmlFor={key} className="text-base font-medium text-gray-800 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </Label>
                      <p className="text-sm text-gray-500">
                        {key === 'emailAppointments' && 'Receive appointment confirmations via email'}
                        {key === 'smsReminders' && 'Get text message reminders for appointments'}
                        {key === 'pushNotifications' && 'Receive push notifications on your device'}
                        {key === 'marketingEmails' && 'Receive updates about new features and offers'}
                        {key === 'securityAlerts' && 'Important security notifications regarding your account'}
                        {key === 'systemUpdates' && 'Notifications about system maintenance and new features'}
                      </p>
                    </div>
                    <Switch
                      id={key}
                      checked={value}
                      onCheckedChange={(checked) => setNotifications({...notifications, [key]: checked})}
                      className="data-[state=checked]:bg-purple-600 data-[state=unchecked]:bg-gray-200"
                    />
                  </div>
                ))}
              </div>

              <Button onClick={handleSaveNotifications} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md shadow-md transition-colors duration-200">
                <Save className="w-4 h-4 mr-2" />
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* General Preferences */}
        <TabsContent value="preferences" className="mt-6">
          <Card className="shadow-lg">
            <CardHeader className="border-b pb-4">
              <CardTitle className="flex items-center text-2xl font-semibold text-gray-800">
                <Monitor className="w-6 h-6 mr-3 text-teal-600" />
                Application Preferences
              </CardTitle>
              <CardDescription className="text-gray-600 mt-1">Customize your application experience</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                <div className="space-y-2">
                  <Label htmlFor="timezone" className="text-sm font-medium text-gray-700">Timezone</Label>
                  <Select value={preferences.timezone} onValueChange={(value) => setPreferences({...preferences, timezone: value})}>
                    <SelectTrigger className="p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500">
                      <SelectValue placeholder="Select a timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                      <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                      <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                      <SelectItem value="Europe/London">GMT (London)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="language" className="text-sm font-medium text-gray-700">Language</Label>
                  <Select value={preferences.language} onValueChange={(value) => setPreferences({...preferences, language: value})}>
                    <SelectTrigger className="p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500">
                      <SelectValue placeholder="Select a language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Spanish">Spanish</SelectItem>
                      <SelectItem value="French">French</SelectItem>
                      <SelectItem value="German">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                <div className="space-y-2">
                  <Label htmlFor="dateFormat" className="text-sm font-medium text-gray-700">Date Format</Label>
                  <Select value={preferences.dateFormat} onValueChange={(value) => setPreferences({...preferences, dateFormat: value})}>
                    <SelectTrigger className="p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500">
                      <SelectValue placeholder="Select date format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY (e.g., 01/25/2024)</SelectItem>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY (e.g., 25/01/2024)</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD (e.g., 2024-01-25)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timeFormat" className="text-sm font-medium text-gray-700">Time Format</Label>
                  <Select value={preferences.timeFormat} onValueChange={(value) => setPreferences({...preferences, timeFormat: value})}>
                    <SelectTrigger className="p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500">
                      <SelectValue placeholder="Select time format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12h">12 Hour (AM/PM)</SelectItem>
                      <SelectItem value="24h">24 Hour</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="theme" className="text-sm font-medium text-gray-700">Theme</Label>
                <Select value={preferences.theme} onValueChange={(value) => setPreferences({...preferences, theme: value})}>
                  <SelectTrigger className="w-full md:w-48 p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500">
                    <SelectValue placeholder="Select theme" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={handleSavePreferences} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md shadow-md transition-colors duration-200">
                <Save className="w-4 h-4 mr-2" />
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security" className="mt-6">
          <Card className="shadow-lg">
            <CardHeader className="border-b pb-4">
              <CardTitle className="flex items-center text-2xl font-semibold text-gray-800">
                <Shield className="w-6 h-6 mr-3 text-red-600" />
                Security Settings
              </CardTitle>
              <CardDescription className="text-gray-600 mt-1">Manage your account security and privacy</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="space-y-6">
                <div className="p-5 border border-gray-200 rounded-lg bg-gray-50 shadow-sm">
                  <h4 className="font-medium text-lg text-gray-900 mb-2">Password</h4>
                  <p className="text-sm text-gray-600 mb-4">Last changed 30 days ago. It's recommended to change your password regularly.</p>
                  <Button variant="outline" size="sm" className="bg-white hover:bg-gray-100 text-gray-700 border-gray-300">
                    Change Password
                  </Button>
                </div>

                <div className="p-5 border border-gray-200 rounded-lg bg-gray-50 shadow-sm">
                  <h4 className="font-medium text-lg text-gray-900 mb-2">Two-Factor Authentication (2FA)</h4>
                  <p className="text-sm text-gray-600 mb-4">Add an extra layer of security by requiring a second verification step.</p>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Not Enabled</Badge>
                    <Button variant="outline" size="sm" className="bg-white hover:bg-gray-100 text-gray-700 border-gray-300">
                      Enable 2FA
                    </Button>
                  </div>
                </div>

                <div className="p-5 border border-gray-200 rounded-lg bg-gray-50 shadow-sm">
                  <h4 className="font-medium text-lg text-gray-900 mb-2">Active Sessions</h4>
                  <p className="text-sm text-gray-600 mb-4">Review and manage devices currently logged into your account.</p>
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-sm p-3 bg-white rounded-md border border-gray-100">
                      <span className="font-medium text-gray-800">Current session - Boston, MA</span>
                      <Badge variant="secondary" className="mt-2 sm:mt-0 bg-green-100 text-green-800">Active</Badge>
                    </div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-sm p-3 bg-white rounded-md border border-gray-100">
                      <span className="text-gray-700">Chrome on Windows - New York, NY (Last activity: 2 hours ago)</span>
                      <Button variant="destructive" size="sm" className="mt-2 sm:mt-0 bg-red-500 hover:bg-red-600 text-white">Revoke</Button>
                    </div>
                  </div>
                </div>

                <div className="p-5 border border-gray-200 rounded-lg bg-gray-50 shadow-sm">
                  <h4 className="font-medium text-lg text-gray-900 mb-2">Login History</h4>
                  <p className="text-sm text-gray-600 mb-4">View a detailed log of your recent login activity.</p>
                  <Button variant="outline" size="sm" className="bg-white hover:bg-gray-100 text-gray-700 border-gray-300">
                    View History
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Billing Settings */}
        <TabsContent value="billing" className="mt-6">
          <Card className="shadow-lg">
            <CardHeader className="border-b pb-4">
              <CardTitle className="flex items-center text-2xl font-semibold text-gray-800">
                <CreditCard className="w-6 h-6 mr-3 text-green-600" />
                Billing & Subscription
              </CardTitle>
              <CardDescription className="text-gray-600 mt-1">Manage your subscription and billing information</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="p-6 bg-green-50 border border-green-200 rounded-xl shadow-sm">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-xl text-green-900">Professional Plan</h4>
                    <p className="text-base text-green-700 mt-1">$99/month • Billed monthly</p>
                    <p className="text-sm text-green-600 mt-2">Next billing date: <span className="font-medium">February 15, 2025</span></p>
                  </div>
                  <Badge className="bg-green-600 text-white px-3 py-1 text-sm font-semibold rounded-full shadow-md">Active</Badge>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button variant="outline" size="sm" className="bg-white hover:bg-green-100 text-green-700 border-green-300">Change Plan</Button>
                  <Button variant="outline" size="sm" className="bg-white hover:bg-red-100 text-red-600 border-red-300">Cancel Subscription</Button>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-5 border border-gray-200 rounded-lg bg-gray-50 shadow-sm">
                  <h4 className="font-medium text-lg text-gray-900 mb-2">Payment Method</h4>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-8 bg-blue-600 rounded-md text-white text-xs font-bold flex items-center justify-center shadow-sm">
                        VISA
                      </div>
                      <div className="text-sm">
                        <span className="font-medium text-gray-800">•••• •••• •••• 4242</span>
                        <span className="text-gray-500 ml-2">Expires 12/27</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="bg-white hover:bg-gray-100 text-gray-700 border-gray-300">
                      Update Card
                    </Button>
                  </div>
                </div>

                <div className="p-5 border border-gray-200 rounded-lg bg-gray-50 shadow-sm">
                  <h4 className="font-medium text-lg text-gray-900 mb-2">Billing Address</h4>
                  <p className="text-sm text-gray-600 mt-4">123 Medical Center Dr, Suite 400, Boston, MA 02101, USA</p>
                  <Button variant="outline" size="sm" className="mt-4 bg-white hover:bg-gray-100 text-gray-700 border-gray-300">
                    Update Address
                  </Button>
                </div>

                <div className="p-5 border border-gray-200 rounded-lg bg-gray-50 shadow-sm">
                  <h4 className="font-medium text-lg text-gray-900 mb-2">Billing History</h4>
                  <p className="text-sm text-gray-600 mb-4">Download your past invoices and receipts for your records.</p>
                  <Button variant="outline" size="sm" className="bg-white hover:bg-gray-100 text-gray-700 border-gray-300">
                    View History
                  </Button>
                </div>
              </div>

              <div className="border-t pt-8">
                <h4 className="font-semibold text-xl text-gray-900 mb-5">Plan Usage (Current Month)</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                    <p className="text-4xl font-extrabold text-blue-600">324</p>
                    <p className="text-sm text-gray-600 mt-2">Appointments this month</p>
                    <p className="text-xs text-green-600 font-medium">Unlimited included</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                    <p className="text-4xl font-extrabold text-blue-600">1,247</p>
                    <p className="text-sm text-gray-600 mt-2">Patient records</p>
                    <p className="text-xs text-green-600 font-medium">Unlimited included</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                    <p className="text-4xl font-extrabold text-blue-600">89</p>
                    <p className="text-sm text-gray-600 mt-2">Video consultations</p>
                    <p className="text-xs text-green-600 font-medium">Unlimited included</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
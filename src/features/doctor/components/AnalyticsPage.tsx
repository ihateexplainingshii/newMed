import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Download, 
  Calendar, 
  Users, 
  FileText, 
  Activity,
  DollarSign,
  Clock,
  Star
} from 'lucide-react';
import { Card,  CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface ReportsProps {
  onNavigate: (page: string) => void;
}

export default function Analytics({ onNavigate }: ReportsProps) {
  const [timeRange, setTimeRange] = useState('7days');

  const consultationData = [
    { name: 'Mon', consultations: 12, prescriptions: 8, videoCall: 5 },
    { name: 'Tue', consultations: 15, prescriptions: 12, videoCall: 7 },
    { name: 'Wed', consultations: 8, prescriptions: 6, videoCall: 3 },
    { name: 'Thu', consultations: 18, prescriptions: 14, videoCall: 9 },
    { name: 'Fri', consultations: 22, prescriptions: 18, videoCall: 12 },
    { name: 'Sat', consultations: 6, prescriptions: 4, videoCall: 2 },
    { name: 'Sun', consultations: 4, prescriptions: 2, videoCall: 1 }
  ];

  const appointmentTypeData = [
    { name: 'Consultation', value: 45, color: '#10B981' },
    { name: 'Follow-up', value: 25, color: '#3B82F6' },
    { name: 'Video Call', value: 20, color: '#8B5CF6' },
    { name: 'Prescription', value: 10, color: '#F59E0B' }
  ];

  const patientSatisfactionData = [
    { month: 'Jan', satisfaction: 4.2, reviews: 45 },
    { month: 'Feb', satisfaction: 4.4, reviews: 52 },
    { month: 'Mar', satisfaction: 4.6, reviews: 48 },
    { month: 'Apr', satisfaction: 4.5, reviews: 61 },
    { month: 'May', satisfaction: 4.7, reviews: 58 },
    { month: 'Jun', satisfaction: 4.8, reviews: 67 }
  ];

  const topConditions = [
    { condition: 'Hypertension', count: 45, percentage: 22 },
    { condition: 'Diabetes Type 2', count: 38, percentage: 18 },
    { condition: 'Anxiety', count: 32, percentage: 16 },
    { condition: 'Common Cold', count: 28, percentage: 14 },
    { condition: 'Migraine', count: 25, percentage: 12 }
  ];

  const metrics = [
    {
      title: 'Total Patients',
      value: '1,247',
      change: '+12.5%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Appointments This Month',
      value: '324',
      change: '+8.2%',
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Prescriptions Issued',
      value: '189',
      change: '+15.3%',
      icon: FileText,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Average Rating',
      value: '4.8',
      change: '+0.2',
      icon: Star,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
          <p className="text-gray-600">Track your practice performance and patient outcomes</p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="1year">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{metric.value}</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                      <span className="text-sm text-green-600">{metric.change}</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-full ${metric.bgColor}`}>
                    <Icon className={`w-6 h-6 ${metric.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
            <CardDescription>Consultations, prescriptions, and video calls</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={consultationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="consultations" stroke="#10B981" strokeWidth={2} />
                <Line type="monotone" dataKey="prescriptions" stroke="#3B82F6" strokeWidth={2} />
                <Line type="monotone" dataKey="videoCall" stroke="#8B5CF6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Appointment Types */}
        <Card>
          <CardHeader>
            <CardTitle>Appointment Distribution</CardTitle>
            <CardDescription>Breakdown by appointment type</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={appointmentTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {appointmentTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Patient Satisfaction */}
        <Card>
          <CardHeader>
            <CardTitle>Patient Satisfaction</CardTitle>
            <CardDescription>Average rating and review count over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={patientSatisfactionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" domain={[0, 5]} />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="right" dataKey="reviews" fill="#E5E7EB" name="Reviews Count" />
                <Line yAxisId="left" type="monotone" dataKey="satisfaction" stroke="#10B981" strokeWidth={3} name="Avg Rating" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Conditions */}
        <Card>
          <CardHeader>
            <CardTitle>Most Common Conditions</CardTitle>
            <CardDescription>Frequently diagnosed conditions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topConditions.map((condition, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">{condition.condition}</span>
                      <span className="text-sm text-gray-600">{condition.count} cases</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${condition.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="ml-4 text-sm font-medium text-gray-600 min-w-[3rem] text-right">
                    {condition.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Summary</CardTitle>
          <CardDescription>Key insights and recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-3 mb-3">
                <div className="p-2 bg-green-100 rounded-full">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="font-semibold text-green-900">Growing Practice</h3>
              </div>
              <p className="text-sm text-green-800">
                Your patient base has grown by 12.5% this month. Consider extending office hours or adding video consultations.
              </p>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-3 mb-3">
                <div className="p-2 bg-blue-100 rounded-full">
                  <Star className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-semibold text-blue-900">High Satisfaction</h3>
              </div>
              <p className="text-sm text-blue-800">
                Patient satisfaction is at 4.8/5. Your focus on patient care is showing excellent results.
              </p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-center space-x-3 mb-3">
                <div className="p-2 bg-purple-100 rounded-full">
                  <Activity className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-semibold text-purple-900">Peak Efficiency</h3>
              </div>
              <p className="text-sm text-purple-800">
                Friday shows highest activity. Consider optimizing scheduling to balance workload throughout the week.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('patients')}>
          <CardContent className="p-4 text-center">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="font-medium text-gray-900">Patient List</p>
            <p className="text-sm text-gray-600">View all patients</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('appointments')}>
          <CardContent className="p-4 text-center">
            <Calendar className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="font-medium text-gray-900">Appointments</p>
            <p className="text-sm text-gray-600">Manage schedule</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('prescriptions')}>
          <CardContent className="p-4 text-center">
            <FileText className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="font-medium text-gray-900">Prescriptions</p>
            <p className="text-sm text-gray-600">View e-prescriptions</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4 text-center">
            <Download className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <p className="font-medium text-gray-900">Export Data</p>
            <p className="text-sm text-gray-600">Download reports</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
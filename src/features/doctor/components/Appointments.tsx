import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Plus, 
  Search, 
  Filter, 
  Video, 
  Phone, 
  MessageSquare,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Badge } from '../../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../../components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../../components/ui/dialog';
import { Label } from 'recharts';
import { Textarea } from '../../../components/ui/textarea';

interface AppointmentsProps {
  onNavigate: (page: string) => void;
}

export default function Appointments({ onNavigate }: AppointmentsProps) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showNewAppointment, setShowNewAppointment] = useState(false);

  const appointments = [
    {
      id: 1,
      patient: 'Sarah Johnson',
      time: '9:00 AM - 9:30 AM',
      date: '2024-01-15',
      type: 'Consultation',
      status: 'confirmed',
      notes: 'Annual checkup and blood pressure monitoring',
      contact: '+1 234-567-8901',
      avatar: 'SJ'
    },
    {
      id: 2,
      patient: 'Michael Chen',
      time: '10:30 AM - 11:00 AM',
      date: '2024-01-15',
      type: 'Follow-up',
      status: 'in-progress',
      notes: 'Diabetes management follow-up',
      contact: '+1 234-567-8902',
      avatar: 'MC'
    },
    {
      id: 3,
      patient: 'Emma Davis',
      time: '11:15 AM - 11:45 AM',
      date: '2024-01-15',
      type: 'Video Consultation',
      status: 'confirmed',
      notes: 'Skin condition evaluation',
      contact: '+1 234-567-8903',
      avatar: 'ED'
    },
    {
      id: 4,
      patient: 'James Wilson',
      time: '2:00 PM - 2:30 PM',
      date: '2024-01-15',
      type: 'Prescription Review',
      status: 'pending',
      notes: 'Review current medications',
      contact: '+1 234-567-8904',
      avatar: 'JW'
    },
    {
      id: 5,
      patient: 'Lisa Anderson',
      time: '3:30 PM - 4:00 PM',
      date: '2024-01-15',
      type: 'Consultation',
      status: 'confirmed',
      notes: 'Joint pain assessment',
      contact: '+1 234-567-8905',
      avatar: 'LA'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="w-4 h-4" />;
      case 'in-progress': return <Clock className="w-4 h-4" />;
      case 'pending': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || appointment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleNewAppointment = () => {
    setShowNewAppointment(false);
    // In a real app, this would save the appointment
  };

  return (
    <>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Appointment Management</h1>
          <p className="text-gray-600 text-lg mt-2">Schedule and manage patient appointments</p>
        </div>
        <Dialog open={showNewAppointment} onOpenChange={setShowNewAppointment}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              New Appointment
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Schedule New Appointment</DialogTitle>
              <DialogDescription>
                Create a new appointment for a patient
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="patient">Patient Name</Label>
                  <Input id="patient" placeholder="Enter patient name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <Input id="time" type="time" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Appointment Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consultation">Consultation</SelectItem>
                      <SelectItem value="follow-up">Follow-up</SelectItem>
                      <SelectItem value="video">Video Consultation</SelectItem>
                      <SelectItem value="prescription">Prescription Review</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" placeholder="Add appointment notes..." />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowNewAppointment(false)}>
                  Cancel
                </Button>
                <Button onClick={handleNewAppointment} className="bg-green-600 hover:bg-green-700">
                  Schedule Appointment
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search patients or appointment types..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-12 text-base"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-44 h-12"
              />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-44 h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.map((appointment) => (
          <Card key={appointment.id} className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-transparent hover:border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-5">
                  <Avatar className="w-14 h-14">
                    <AvatarFallback className="bg-green-100 text-green-700 font-semibold text-lg">
                      {appointment.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <h3 className="text-lg font-semibold text-gray-900">{appointment.patient}</h3>
                      <Badge className={getStatusColor(appointment.status)}>
                        {getStatusIcon(appointment.status)}
                        <span className="ml-1 capitalize">{appointment.status}</span>
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="font-medium">{appointment.time}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                        <span>{appointment.type}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">{appointment.notes}</p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-end sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 ml-4">
                  {appointment.status === 'in-progress' && (
                    <Button size="sm" onClick={() => onNavigate('video')} className="bg-green-600 hover:bg-green-700 whitespace-nowrap">
                      <Video className="w-4 h-4 mr-1" />
                      Join Call
                    </Button>
                  )}
                  {appointment.type === 'Video Consultation' && appointment.status === 'confirmed' && (
                    <Button size="sm" variant="outline" onClick={() => onNavigate('video')} className="whitespace-nowrap">
                      <Video className="w-4 h-4 mr-1" />
                      Start Video
                    </Button>
                  )}
                  <div className="flex space-x-1">
                    <Button size="sm" variant="outline" className="p-2">
                      <Phone className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => onNavigate('messages')} className="p-2">
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="p-2">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 p-2">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAppointments.length === 0 && (
        <Card className="mt-12">
          <CardContent className="p-16 text-center">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-6" />
            <h3 className="text-xl font-semibold text-gray-900 mb-3">No appointments found</h3>
            <p className="text-gray-500 mb-6 text-lg">No appointments match your current filters.</p>
            <Button onClick={() => setShowNewAppointment(true)} className="bg-green-600 hover:bg-green-700 h-12 px-6">
              <Plus className="w-5 h-5 mr-2" />
              Schedule New Appointment
            </Button>
          </CardContent>
        </Card>
      )}
    </>
  );
}
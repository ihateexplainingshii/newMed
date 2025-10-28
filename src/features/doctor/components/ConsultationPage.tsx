import React, { useState } from 'react';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  PhoneOff, 
  Users, 
  Share, 
  MessageSquare,
  Settings,
  Maximize,
  Minimize,
  MoreVertical,
  Clock,
  Calendar
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback} from '../../../components/ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../../components/ui/dialog';

interface VideoConsultationProps {
  onNavigate: (page: string) => void;
}

export default function VideoConsultation({ onNavigate }: VideoConsultationProps) {
  const [isCallActive, setIsCallActive] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentCall, setCurrentCall] = useState<any>(null);

  const upcomingCalls = [
    {
      id: 1,
      patient: 'Sarah Johnson',
      time: '10:30 AM',
      duration: '30 min',
      status: 'scheduled',
      avatar: 'SJ',
      reason: 'Follow-up consultation'
    },
    {
      id: 2,
      patient: 'Emma Davis',
      time: '2:00 PM',
      duration: '15 min',
      status: 'waiting',
      avatar: 'ED',
      reason: 'Skin condition review'
    },
    {
      id: 3,
      patient: 'James Wilson',
      time: '3:30 PM',
      duration: '45 min',
      status: 'scheduled',
      avatar: 'JW',
      reason: 'Initial consultation'
    }
  ];

  const recentCalls = [
    {
      id: 1,
      patient: 'Michael Chen',
      date: 'Today, 9:00 AM',
      duration: '25 min',
      outcome: 'Prescription updated',
      avatar: 'MC'
    },
    {
      id: 2,
      patient: 'Lisa Anderson',
      date: 'Yesterday, 4:15 PM',
      duration: '20 min',
      outcome: 'Follow-up scheduled',
      avatar: 'LA'
    }
  ];

  const startCall = (patient: any) => {
    setCurrentCall(patient);
    setIsCallActive(true);
  };

  const endCall = () => {
    setIsCallActive(false);
    setCurrentCall(null);
  };

  if (isCallActive && currentCall) {
    return (
      <div className={`h-screen bg-gray-900 flex flex-col ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
        {/* Call Header */}
        <div className="bg-gray-800 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Avatar className="w-10 h-10">
              <AvatarFallback className="bg-green-100 text-green-700">
                {currentCall.avatar}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold">{currentCall.patient}</h3>
              <p className="text-sm text-gray-300">In call • 05:23</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              size="sm" 
              variant="ghost" 
              className="text-white hover:bg-gray-700"
              onClick={() => setIsFullscreen(!isFullscreen)}
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </Button>
            <Button size="sm" variant="ghost" className="text-white hover:bg-gray-700">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Video Area */}
        <div className="flex-1 relative bg-gray-900">
          {/* Patient Video (Main) */}
          <div className="w-full h-full bg-gray-800 flex items-center justify-center">
            <div className="text-center text-white">
              <Avatar className="w-32 h-32 mx-auto mb-4">
                <AvatarFallback className="bg-green-600 text-white text-3xl">
                  {currentCall.avatar}
                </AvatarFallback>
              </Avatar>
              <p className="text-xl font-semibold">{currentCall.patient}</p>
              <p className="text-gray-300">Video consultation in progress</p>
            </div>
          </div>

          {/* Doctor Video (Picture-in-Picture) */}
          <div className="absolute top-4 right-4 w-48 h-36 bg-gray-700 rounded-lg border-2 border-gray-600 overflow-hidden">
            <div className="w-full h-full flex items-center justify-center text-white">
              <div className="text-center">
                <Avatar className="w-16 h-16 mx-auto mb-2">
                  <AvatarFallback className="bg-blue-600 text-white">DR</AvatarFallback>
                </Avatar>
                <p className="text-sm">Dr. Smith</p>
              </div>
            </div>
          </div>

          {/* Call Status */}
          <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm">
            🔴 Recording
          </div>
        </div>

        {/* Call Controls */}
        <div className="bg-gray-800 p-6">
          <div className="flex items-center justify-center space-x-4">
            <Button
              size="lg"
              variant={isMicOn ? "default" : "destructive"}
              onClick={() => setIsMicOn(!isMicOn)}
              className="w-12 h-12 rounded-full"
            >
              {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </Button>
            
            <Button
              size="lg"
              variant={isVideoOn ? "default" : "destructive"}
              onClick={() => setIsVideoOn(!isVideoOn)}
              className="w-12 h-12 rounded-full"
            >
              {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </Button>
            
            <Button
              size="lg"
              variant="destructive"
              onClick={endCall}
              className="w-16 h-12 rounded-full"
            >
              <PhoneOff className="w-5 h-5" />
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="w-12 h-12 rounded-full text-white border-gray-600 hover:bg-gray-700"
            >
              <Share className="w-5 h-5" />
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              onClick={() => onNavigate('messages')}
              className="w-12 h-12 rounded-full text-white border-gray-600 hover:bg-gray-700"
            >
              <MessageSquare className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Video Consultations</h1>
          <p className="text-gray-600">Manage your telemedicine sessions</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Video className="w-4 h-4 mr-2" />
          Start Instant Call
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today's Calls</p>
                <p className="text-2xl font-bold text-gray-900">8</p>
                <p className="text-xs text-green-600">+2 from yesterday</p>
              </div>
              <Video className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Calls</p>
                <p className="text-2xl font-bold text-blue-600">1</p>
                <p className="text-xs text-blue-600">In progress</p>
              </div>
              <Phone className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Waiting Patients</p>
                <p className="text-2xl font-bold text-yellow-600">3</p>
                <p className="text-xs text-yellow-600">Ready to join</p>
              </div>
              <Users className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Duration</p>
                <p className="text-2xl font-bold text-purple-600">24m</p>
                <p className="text-xs text-purple-600">This week</p>
              </div>
              <Clock className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Calls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              Scheduled Calls Today
            </CardTitle>
            <CardDescription>Your upcoming video consultations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingCalls.map((call) => (
                <div key={call.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-green-100 text-green-700">
                        {call.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-gray-900">{call.patient}</p>
                      <p className="text-sm text-gray-500">{call.reason}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500">{call.time} • {call.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={call.status === 'waiting' ? 'default' : 'secondary'}>
                      {call.status === 'waiting' ? 'Patient Waiting' : 'Scheduled'}
                    </Badge>
                    <Button
                      size="sm"
                      onClick={() => startCall(call)}
                      className={call.status === 'waiting' ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}
                    >
                      <Video className="w-4 h-4 mr-1" />
                      {call.status === 'waiting' ? 'Join' : 'Start'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Calls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Phone className="w-5 h-5 mr-2" />
              Recent Consultations
            </CardTitle>
            <CardDescription>Your completed video calls</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCalls.map((call) => (
                <div key={call.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-gray-100 text-gray-700">
                        {call.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-gray-900">{call.patient}</p>
                      <p className="text-sm text-gray-500">{call.outcome}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500">{call.date} • {call.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">Completed</Badge>
                    <Button size="sm" variant="outline">
                      View Notes
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <Card className="bg-gradient-to-r from-green-50 to-teal-50 border-green-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Video System Status</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Connection: Excellent</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Server: Online</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Recording: Available</span>
                </div>
              </div>
            </div>
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Test Connection
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('appointments')}>
          <CardContent className="p-6 text-center">
            <Calendar className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Schedule Call</h3>
            <p className="text-sm text-gray-600">Book a new video consultation</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('patients')}>
          <CardContent className="p-6 text-center">
            <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Patient Records</h3>
            <p className="text-sm text-gray-600">Access patient information</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('messages')}>
          <CardContent className="p-6 text-center">
            <MessageSquare className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Messages</h3>
            <p className="text-sm text-gray-600">Chat with patients</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { 
  MessageSquare, 
  Send, 
  Search, 
  Plus, 
  Phone, 
  Video, 
  Paperclip,
  MoreVertical,
  Star,
  Archive,
  Trash2
} from 'lucide-react';
import { Card , CardContent, CardDescription, CardHeader, CardTitle} from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Badge } from '../../../components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '../../../components/ui/avatar';
import { Textarea } from '../../../components/ui/textarea';
import { ScrollArea } from '../../../components/ui/scroll-area';

interface MessagesProps {
  onNavigate: (page: string) => void;
}

export default function Messages({ onNavigate }: MessagesProps) {
  const [selectedChat, setSelectedChat] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newMessage, setNewMessage] = useState('');

  const conversations = [
    {
      id: 1,
      patient: 'Sarah Johnson',
      lastMessage: 'Thank you for the prescription. When should I expect to feel better?',
      timestamp: '2 minutes ago',
      unread: 2,
      avatar: 'SJ',
      status: 'online',
      messages: [
        { id: 1, sender: 'patient', text: 'Hello Dr. Smith, I have a question about my medication.', timestamp: '10:30 AM' },
        { id: 2, sender: 'doctor', text: 'Hi Sarah! Of course, what would you like to know?', timestamp: '10:32 AM' },
        { id: 3, sender: 'patient', text: 'I\'ve been taking the Lisinopril for 3 days now, but I\'m still experiencing some dizziness.', timestamp: '10:35 AM' },
        { id: 4, sender: 'doctor', text: 'That\'s a common side effect that usually subsides within the first week. Are you taking it with food?', timestamp: '10:37 AM' },
        { id: 5, sender: 'patient', text: 'Yes, I take it with breakfast every morning.', timestamp: '10:40 AM' },
        { id: 6, sender: 'doctor', text: 'Good. If the dizziness persists beyond next week, please let me know. Also, make sure you\'re staying hydrated.', timestamp: '10:42 AM' },
        { id: 7, sender: 'patient', text: 'Thank you for the prescription. When should I expect to feel better?', timestamp: '10:45 AM' }
      ]
    },
    {
      id: 2,
      patient: 'Michael Chen',
      lastMessage: 'I\'ll see you tomorrow for the follow-up appointment.',
      timestamp: '1 hour ago',
      unread: 0,
      avatar: 'MC',
      status: 'offline',
      messages: [
        { id: 1, sender: 'doctor', text: 'Hi Michael, just wanted to follow up on your blood test results.', timestamp: '9:15 AM' },
        { id: 2, sender: 'patient', text: 'Hi Dr. Smith! How did they look?', timestamp: '9:20 AM' },
        { id: 3, sender: 'doctor', text: 'Your cholesterol levels have improved significantly since starting the medication. Great progress!', timestamp: '9:22 AM' },
        { id: 4, sender: 'patient', text: 'That\'s wonderful news! Should I continue with the same dosage?', timestamp: '9:25 AM' },
        { id: 5, sender: 'doctor', text: 'Yes, let\'s stick with the current plan. I\'d like to see you for a follow-up in a month.', timestamp: '9:27 AM' },
        { id: 6, sender: 'patient', text: 'I\'ll see you tomorrow for the follow-up appointment.', timestamp: '9:30 AM' }
      ]
    },
    {
      id: 3,
      patient: 'Emma Davis',
      lastMessage: 'The rash seems to be clearing up. Thank you!',
      timestamp: '3 hours ago',
      unread: 1,
      avatar: 'ED',
      status: 'online',
      messages: [
        { id: 1, sender: 'patient', text: 'Dr. Smith, I wanted to update you on the topical cream you prescribed.', timestamp: '8:00 AM' },
        { id: 2, sender: 'doctor', text: 'Hi Emma! How is it working for you?', timestamp: '8:05 AM' },
        { id: 3, sender: 'patient', text: 'The rash seems to be clearing up. Thank you!', timestamp: '8:10 AM' }
      ]
    },
    {
      id: 4,
      patient: 'James Wilson',
      lastMessage: 'Could we schedule a video consultation this week?',
      timestamp: '1 day ago',
      unread: 1,
      avatar: 'JW',
      status: 'offline',
      messages: [
        { id: 1, sender: 'patient', text: 'Hello Dr. Smith, I hope you\'re doing well.', timestamp: 'Yesterday 2:00 PM' },
        { id: 2, sender: 'patient', text: 'Could we schedule a video consultation this week?', timestamp: 'Yesterday 2:01 PM' }
      ]
    }
  ];

  const filteredConversations = conversations.filter(conv =>
    conv.patient.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sendMessage = () => {
    if (newMessage.trim() && selectedChat) {
      // In a real app, this would send the message
      setNewMessage('');
    }
  };

  const totalUnread = conversations.reduce((sum, conv) => sum + conv.unread, 0);

  return (
    <div className="h-[calc(100vh-12rem)] flex">
      {/* Conversations List */}
      {/* On small screens, hide conversations if a chat is selected, or make it full width */}
      <div className={`
          w-full md:w-1/3 
          border-r border-gray-200 bg-white
          ${selectedChat ? 'hidden md:block' : 'block'} 
      `}>
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Messages</h2>
            <Badge variant="secondary">{totalUnread} unread</Badge>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <ScrollArea className="h-[calc(100%-120px)]">
          <div className="divide-y divide-gray-200">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedChat(conversation)}
                className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedChat?.id === conversation.id ? 'bg-green-50 border-r-2 border-green-500' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-green-100 text-green-700">
                        {conversation.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                      conversation.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-gray-900 truncate">{conversation.patient}</p>
                      <p className="text-xs text-gray-500">{conversation.timestamp}</p>
                    </div>
                    <p className="text-sm text-gray-600 truncate mt-1">{conversation.lastMessage}</p>
                  </div>
                  {conversation.unread > 0 && (
                    <Badge variant="destructive" className="ml-2">
                      {conversation.unread}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      {/* On small screens, take full width when a chat is selected */}
      <div className={`
          flex-1 flex flex-col 
          ${selectedChat ? 'block' : 'hidden md:flex'} 
      `}>
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 bg-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {/* Add a back button for mobile */}
                  <Button 
                    size="icon" 
                    variant="ghost" 
                    className="md:hidden mr-2" 
                    onClick={() => setSelectedChat(null)}
                  >
                    <ArrowLeft className="w-4 h-4" /> {/* You'll need to import ArrowLeft from 'lucide-react' */}
                  </Button>
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-green-100 text-green-700">
                      {selectedChat.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-gray-900">{selectedChat.patient}</h3>
                    <p className="text-sm text-gray-500">
                      {selectedChat.status === 'online' ? 'Online' : 'Last seen 2 hours ago'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline" onClick={() => onNavigate('appointments')}>
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => onNavigate('video')}>
                    <Video className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {selectedChat.messages.map((message: any) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'doctor' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] sm:max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.sender === 'doctor'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}>
                      <p className="text-sm">{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'doctor' ? 'text-green-100' : 'text-gray-500'
                      }`}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="flex items-end space-x-2">
                <Button size="sm" variant="outline">
                  <Paperclip className="w-4 h-4" />
                </Button>
                <div className="flex-1">
                  <Textarea
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                    className="min-h-[40px] max-h-[120px] resize-none"
                  />
                </div>
                <Button onClick={sendMessage} className="bg-green-600 hover:bg-green-700">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center p-4"> {/* Added padding for small screens */}
              <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
              <p className="text-gray-500">Choose a patient from the list to start messaging</p>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions Panel */}
      {/* On small screens, hide this panel */}
      {selectedChat && (
        <div className="
            hidden lg:block lg:w-80 
            border-l border-gray-200 bg-gray-50 p-4
        ">
          <h3 className="font-semibold text-gray-900 mb-4">Patient Actions</h3>
          <div className="space-y-3">
            <Button onClick={() => onNavigate('appointments')} className="w-full justify-start" variant="outline">
              <Phone className="w-4 h-4 mr-2" />
              Schedule Call
            </Button>
            <Button onClick={() => onNavigate('video')} className="w-full justify-start" variant="outline">
              <Video className="w-4 h-4 mr-2" />
              Start Video Consultation
            </Button>
            <Button onClick={() => onNavigate('prescriptions')} className="w-full justify-start" variant="outline">
              <MessageSquare className="w-4 h-4 mr-2" />
              Send Prescription
            </Button>
            <Button onClick={() => onNavigate('patients')} className="w-full justify-start" variant="outline">
              <Archive className="w-4 h-4 mr-2" />
              View Patient Record
            </Button>
          </div>

          <div className="mt-6">
            <h4 className="font-medium text-gray-900 mb-3">Conversation Actions</h4>
            <div className="space-y-2">
              <Button className="w-full justify-start" variant="outline" size="sm">
                <Star className="w-4 h-4 mr-2" />
                Star Conversation
              </Button>
              <Button className="w-full justify-start" variant="outline" size="sm">
                <Archive className="w-4 h-4 mr-2" />
                Archive
              </Button>
              <Button className="w-full justify-start text-red-600 hover:text-red-700" variant="outline" size="sm">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
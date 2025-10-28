import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Edit, 
  Eye, 
  Phone, 
  Mail, 
  Calendar,
  FileText,
  Activity,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { Card,  CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Badge } from '../../../components/ui/badge';
import { Avatar,  AvatarImage, AvatarFallback } from '../../../components/ui/avatar';
import { Select ,  SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Dialog,  DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger  } from '../../../components/ui/dialog';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
interface PatientsProps {
  onNavigate: (page: string) => void;
}

export default function Patients({ onNavigate }: PatientsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewPatient, setShowNewPatient] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [showPatientDetail, setShowPatientDetail] = useState(false);

  const patients = [
    {
      id: 1,
      name: 'Sarah Johnson',
      age: 34,
      gender: 'Female',
      phone: '+1 234-567-8901',
      email: 'sarah.johnson@email.com',
      lastVisit: '2024-01-10',
      nextAppointment: '2024-01-15',
      status: 'active',
      avatar: 'SJ',
      address: '123 Main St, Boston, MA 02101',
      emergencyContact: 'John Johnson - +1 234-567-8999',
      allergies: ['Penicillin', 'Shellfish'],
      medications: ['Lisinopril 10mg', 'Metformin 500mg'],
      conditions: ['Hypertension', 'Type 2 Diabetes'],
      bloodType: 'A+',
      insurance: 'Blue Cross Blue Shield'
    },
    {
      id: 2,
      name: 'Michael Chen',
      age: 42,
      gender: 'Male',
      phone: '+1 234-567-8902',
      email: 'michael.chen@email.com',
      lastVisit: '2024-01-08',
      nextAppointment: '2024-01-15',
      status: 'active',
      avatar: 'MC',
      address: '456 Oak Ave, Cambridge, MA 02139',
      emergencyContact: 'Lisa Chen - +1 234-567-8998',
      allergies: ['None known'],
      medications: ['Atorvastatin 20mg'],
      conditions: ['High Cholesterol'],
      bloodType: 'B+',
      insurance: 'Aetna'
    },
    {
      id: 3,
      name: 'Emma Davis',
      age: 28,
      gender: 'Female',
      phone: '+1 234-567-8903',
      email: 'emma.davis@email.com',
      lastVisit: '2024-01-05',
      nextAppointment: '2024-01-15',
      status: 'active',
      avatar: 'ED',
      address: '789 Pine St, Somerville, MA 02144',
      emergencyContact: 'Robert Davis - +1 234-567-8997',
      allergies: ['Latex'],
      medications: ['Birth Control'],
      conditions: ['None'],
      bloodType: 'O-',
      insurance: 'Harvard Pilgrim'
    },
    {
      id: 4,
      name: 'James Wilson',
      age: 56,
      gender: 'Male',
      phone: '+1 234-567-8904',
      email: 'james.wilson@email.com',
      lastVisit: '2023-12-20',
      nextAppointment: null,
      status: 'inactive',
      avatar: 'JW',
      address: '321 Elm St, Newton, MA 02458',
      emergencyContact: 'Mary Wilson - +1 234-567-8996',
      allergies: ['Aspirin'],
      medications: ['Metoprolol 25mg', 'Simvastatin 40mg'],
      conditions: ['Hypertension', 'Coronary Artery Disease'],
      bloodType: 'AB+',
      insurance: 'Medicare'
    }
  ];

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.includes(searchTerm)
  );

  const handlePatientClick = (patient: any) => {
    setSelectedPatient(patient);
    setShowPatientDetail(true);
  };

  const handleNewPatient = () => {
    setShowNewPatient(false);
    // In a real app, this would save the patient
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patient Management</h1>
          <p className="text-gray-600">Manage patient records and information</p>
        </div>
        <Dialog open={showNewPatient} onOpenChange={setShowNewPatient}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Patient
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Patient</DialogTitle>
              <DialogDescription>
                Enter patient information to create a new record
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="Enter first name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Enter last name" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" type="number" placeholder="Age" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bloodType">Blood Type</Label>
                  <Input id="bloodType" placeholder="A+" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" placeholder="+1 234-567-8900" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="patient@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="Street address" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergency">Emergency Contact</Label>
                <Input id="emergency" placeholder="Name - Phone" />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowNewPatient(false)}>
                  Cancel
                </Button>
                <Button onClick={handleNewPatient} className="bg-green-600 hover:bg-green-700">
                  Add Patient
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search patients by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Patients Grid */}
      <div className="grid gap-4">
        {filteredPatients.map((patient) => (
          <Card key={patient.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => handlePatientClick(patient)}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-green-100 text-green-700">
                      {patient.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{patient.name}</h3>
                      <Badge variant={patient.status === 'active' ? 'default' : 'secondary'}>
                        {patient.status === 'active' ? (
                          <CheckCircle className="w-3 h-3 mr-1" />
                        ) : (
                          <AlertCircle className="w-3 h-3 mr-1" />
                        )}
                        {patient.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Activity className="w-4 h-4 mr-1" />
                        Age: {patient.age}, {patient.gender}
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-1" />
                        {patient.phone}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        Last: {patient.lastVisit}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline" onClick={(e) => {e.stopPropagation(); onNavigate('appointments');}}>
                    <Calendar className="w-4 h-4 mr-1" />
                    Schedule
                  </Button>
                  <Button size="sm" variant="outline" onClick={(e) => {e.stopPropagation(); onNavigate('prescriptions');}}>
                    <FileText className="w-4 h-4 mr-1" />
                    Prescribe
                  </Button>
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Patient Detail Dialog */}
      {selectedPatient && (
        <Dialog open={showPatientDetail} onOpenChange={setShowPatientDetail}>
          <DialogContent className="sm:max-w-[800px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-3">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-green-100 text-green-700">
                    {selectedPatient.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2>{selectedPatient.name}</h2>
                  <p className="text-sm text-gray-500">Patient ID: #{selectedPatient.id}</p>
                </div>
              </DialogTitle>
            </DialogHeader>
            
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="medical">Medical</TabsTrigger>
                <TabsTrigger value="appointments">Appointments</TabsTrigger>
                <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Contact Information</Label>
                    <div className="space-y-1 text-sm">
                      <p><Phone className="w-4 h-4 inline mr-2" />{selectedPatient.phone}</p>
                      <p><Mail className="w-4 h-4 inline mr-2" />{selectedPatient.email}</p>
                      <p className="text-gray-600">{selectedPatient.address}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Personal Information</Label>
                    <div className="space-y-1 text-sm">
                      <p>Age: {selectedPatient.age}</p>
                      <p>Gender: {selectedPatient.gender}</p>
                      <p>Blood Type: {selectedPatient.bloodType}</p>
                      <p>Insurance: {selectedPatient.insurance}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Emergency Contact</Label>
                  <p className="text-sm">{selectedPatient.emergencyContact}</p>
                </div>
              </TabsContent>
              
              <TabsContent value="medical" className="space-y-4">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label>Allergies</Label>
                    <div className="flex flex-wrap gap-2">
                      {selectedPatient.allergies.map((allergy: string, index: number) => (
                        <Badge key={index} variant="destructive">{allergy}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Current Medications</Label>
                    <div className="flex flex-wrap gap-2">
                      {selectedPatient.medications.map((medication: string, index: number) => (
                        <Badge key={index} variant="outline">{medication}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Medical Conditions</Label>
                    <div className="flex flex-wrap gap-2">
                      {selectedPatient.conditions.map((condition: string, index: number) => (
                        <Badge key={index} variant="secondary">{condition}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="appointments" className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label>Appointment History</Label>
                  <Button size="sm" onClick={() => onNavigate('appointments')} className="bg-green-600 hover:bg-green-700">
                    <Plus className="w-4 h-4 mr-1" />
                    Schedule New
                  </Button>
                </div>
                <div className="space-y-2">
                  <div className="p-3 border rounded-lg">
                    <p className="font-medium">Last Visit: {selectedPatient.lastVisit}</p>
                    <p className="text-sm text-gray-600">Routine checkup and medication review</p>
                  </div>
                  {selectedPatient.nextAppointment && (
                    <div className="p-3 border rounded-lg bg-green-50">
                      <p className="font-medium">Next Appointment: {selectedPatient.nextAppointment}</p>
                      <p className="text-sm text-gray-600">Scheduled follow-up consultation</p>
                    </div>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="prescriptions" className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label>Prescription History</Label>
                  <Button size="sm" onClick={() => onNavigate('prescriptions')} className="bg-green-600 hover:bg-green-700">
                    <Plus className="w-4 h-4 mr-1" />
                    New Prescription
                  </Button>
                </div>
                <div className="space-y-2">
                  {selectedPatient.medications.map((medication: string, index: number) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <p className="font-medium">{medication}</p>
                      <p className="text-sm text-gray-600">Active prescription</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      )}

      {filteredPatients.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No patients found</h3>
            <p className="text-gray-500 mb-4">No patients match your current search.</p>
            <Button onClick={() => setShowNewPatient(true)} className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Add New Patient
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
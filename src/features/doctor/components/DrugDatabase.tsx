import React, { useState } from 'react';
import { 
  Database, 
  Search, 
  Filter, 
  Info, 
  AlertTriangle, 
  Shield, 
  FileText,
  BookOpen,
  Heart,
  Zap,
  Clock
} from 'lucide-react';
import { Card , CardContent, CardDescription, CardHeader, CardTitle} from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Badge } from '../../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue  } from '../../../components/ui/select';
import { Tabs , TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger  } from '../../../components/ui/dialog';

interface DrugDatabaseProps {
  onNavigate: (page: string) => void;
}

export default function DrugDatabase({ onNavigate }: DrugDatabaseProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedDrug, setSelectedDrug] = useState<any>(null);
  const [showDrugDetail, setShowDrugDetail] = useState(false);

  const medications = [
    {
      id: 1,
      name: 'Lisinopril',
      genericName: 'Lisinopril',
      brandNames: ['Prinivil', 'Zestril'],
      category: 'Cardiovascular',
      dosageStrengths: ['5mg', '10mg', '20mg', '40mg'],
      form: 'Tablet',
      indication: 'Hypertension, Heart Failure',
      contraindications: ['Pregnancy', 'Angioedema history'],
      sideEffects: ['Dry cough', 'Dizziness', 'Hyperkalemia'],
      interactions: ['Potassium supplements', 'NSAIDs', 'Diuretics'],
      dosing: 'Initial: 10mg once daily, Max: 40mg once daily',
      warnings: ['Monitor kidney function', 'Check potassium levels'],
      cost: '$$$'
    },
    {
      id: 2,
      name: 'Metformin',
      genericName: 'Metformin HCl',
      brandNames: ['Glucophage', 'Fortamet'],
      category: 'Diabetes',
      dosageStrengths: ['500mg', '850mg', '1000mg'],
      form: 'Tablet, Extended-release',
      indication: 'Type 2 Diabetes Mellitus',
      contraindications: ['Kidney disease', 'Liver disease', 'Heart failure'],
      sideEffects: ['GI upset', 'Diarrhea', 'Metallic taste'],
      interactions: ['Alcohol', 'Contrast dye', 'Diuretics'],
      dosing: 'Initial: 500mg twice daily with meals, Max: 2000mg daily',
      warnings: ['Risk of lactic acidosis', 'Monitor kidney function'],
      cost: '$'
    },
    {
      id: 3,
      name: 'Amoxicillin',
      genericName: 'Amoxicillin',
      brandNames: ['Amoxil'],
      category: 'Antibiotic',
      dosageStrengths: ['250mg', '500mg', '875mg'],
      form: 'Capsule, Tablet, Suspension',
      indication: 'Bacterial infections',
      contraindications: ['Penicillin allergy'],
      sideEffects: ['Nausea', 'Diarrhea', 'Skin rash'],
      interactions: ['Warfarin', 'Methotrexate'],
      dosing: '250-500mg every 8 hours for 7-10 days',
      warnings: ['Complete full course', 'Monitor for allergic reactions'],
      cost: '$'
    },
    {
      id: 4,
      name: 'Atorvastatin',
      genericName: 'Atorvastatin Calcium',
      brandNames: ['Lipitor'],
      category: 'Cardiovascular',
      dosageStrengths: ['10mg', '20mg', '40mg', '80mg'],
      form: 'Tablet',
      indication: 'Hyperlipidemia, Cardiovascular disease prevention',
      contraindications: ['Active liver disease', 'Pregnancy'],
      sideEffects: ['Muscle pain', 'Liver enzyme elevation', 'Headache'],
      interactions: ['Warfarin', 'Digoxin', 'Cyclosporine'],
      dosing: 'Initial: 20mg once daily, Max: 80mg once daily',
      warnings: ['Monitor liver function', 'Watch for muscle symptoms'],
      cost: '$$'
    },
    {
      id: 5,
      name: 'Omeprazole',
      genericName: 'Omeprazole',
      brandNames: ['Prilosec'],
      category: 'Gastrointestinal',
      dosageStrengths: ['10mg', '20mg', '40mg'],
      form: 'Capsule, Tablet',
      indication: 'GERD, Peptic ulcer disease',
      contraindications: ['Hypersensitivity to PPIs'],
      sideEffects: ['Headache', 'Nausea', 'Abdominal pain'],
      interactions: ['Warfarin', 'Clopidogrel', 'Atazanavir'],
      dosing: '20mg once daily before breakfast',
      warnings: ['Long-term use risks', 'Monitor magnesium levels'],
      cost: '$'
    }
  ];

  const drugCategories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Cardiovascular', label: 'Cardiovascular' },
    { value: 'Diabetes', label: 'Diabetes' },
    { value: 'Antibiotic', label: 'Antibiotics' },
    { value: 'Gastrointestinal', label: 'Gastrointestinal' },
    { value: 'Neurological', label: 'Neurological' }
  ];

  const filteredMedications = medications.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         med.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         med.indication.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || med.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleDrugClick = (drug: any) => {
    setSelectedDrug(drug);
    setShowDrugDetail(true);
  };

  const getCostColor = (cost: string) => {
    switch (cost) {
      case '$': return 'bg-green-100 text-green-800';
      case '$$': return 'bg-yellow-100 text-yellow-800';
      case '$$$': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Drug Database</h1>
          <p className="text-gray-600">Comprehensive medication information for safe prescribing</p>
        </div>
        <Button onClick={() => onNavigate('prescriptions')} className="bg-green-600 hover:bg-green-700">
          <FileText className="w-4 h-4 mr-2" />
          Create Prescription
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search medications by name, indication, or active ingredient..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {drugCategories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Medications</p>
                <p className="text-2xl font-bold text-gray-900">2,847</p>
              </div>
              <Database className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-gray-900">24</p>
              </div>
              <BookOpen className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Interactions</p>
                <p className="text-2xl font-bold text-gray-900">1,234</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Last Updated</p>
                <p className="text-2xl font-bold text-gray-900">Today</p>
              </div>
              <Clock className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Medications Grid */}
      <div className="grid gap-4">
        {filteredMedications.map((medication) => (
          <Card key={medication.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleDrugClick(medication)}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{medication.name}</h3>
                    <Badge variant="outline">{medication.category}</Badge>
                    <Badge className={getCostColor(medication.cost)}>
                      {medication.cost}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    <span className="font-medium">Generic:</span> {medication.genericName}
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    <span className="font-medium">Indication:</span> {medication.indication}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{medication.form}</span>
                    <span>•</span>
                    <span>Strengths: {medication.dosageStrengths.join(', ')}</span>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  <Info className="w-4 h-4 mr-1" />
                  Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Drug Detail Dialog */}
      {selectedDrug && (
        <Dialog open={showDrugDetail} onOpenChange={setShowDrugDetail}>
          <DialogContent className="sm:max-w-[800px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-3">
                <div>
                  <h2>{selectedDrug.name}</h2>
                  <p className="text-sm text-gray-500 font-normal">{selectedDrug.genericName}</p>
                </div>
              </DialogTitle>
            </DialogHeader>
            
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="dosing">Dosing</TabsTrigger>
                <TabsTrigger value="safety">Safety</TabsTrigger>
                <TabsTrigger value="interactions">Interactions</TabsTrigger>
                <TabsTrigger value="cost">Cost</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900">Brand Names</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedDrug.brandNames.map((brand: string, index: number) => (
                        <Badge key={index} variant="secondary">{brand}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900">Available Strengths</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedDrug.dosageStrengths.map((strength: string, index: number) => (
                        <Badge key={index} variant="outline">{strength}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-900">Indications</h4>
                  <p className="text-sm text-gray-600">{selectedDrug.indication}</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-900">Dosage Form</h4>
                  <p className="text-sm text-gray-600">{selectedDrug.form}</p>
                </div>
              </TabsContent>
              
              <TabsContent value="dosing" className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-900 mb-2">Recommended Dosing</h4>
                  <p className="text-sm text-blue-800">{selectedDrug.dosing}</p>
                </div>
              </TabsContent>
              
              <TabsContent value="safety" className="space-y-4">
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <h4 className="font-medium text-red-900 mb-2 flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Contraindications
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedDrug.contraindications.map((contra: string, index: number) => (
                        <Badge key={index} variant="destructive">{contra}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h4 className="font-medium text-yellow-900 mb-2 flex items-center">
                      <Shield className="w-4 h-4 mr-2" />
                      Warnings & Precautions
                    </h4>
                    <ul className="text-sm text-yellow-800 space-y-1">
                      {selectedDrug.warnings.map((warning: string, index: number) => (
                        <li key={index}>• {warning}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900">Common Side Effects</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedDrug.sideEffects.map((effect: string, index: number) => (
                        <Badge key={index} variant="secondary">{effect}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="interactions" className="space-y-4">
                <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <h4 className="font-medium text-orange-900 mb-2 flex items-center">
                    <Zap className="w-4 h-4 mr-2" />
                    Drug Interactions
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedDrug.interactions.map((interaction: string, index: number) => (
                      <Badge key={index} className="bg-orange-100 text-orange-800">{interaction}</Badge>
                    ))}
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="cost" className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-medium text-green-900 mb-2 flex items-center">
                    <Heart className="w-4 h-4 mr-2" />
                    Cost Information
                  </h4>
                  <div className="flex items-center space-x-4">
                    <Badge className={getCostColor(selectedDrug.cost)}>
                      Cost Level: {selectedDrug.cost}
                    </Badge>
                    <span className="text-sm text-green-800">
                      Generic available • Insurance typically covers
                    </span>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-end space-x-2 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowDrugDetail(false)}>
                Close
              </Button>
              <Button onClick={() => onNavigate('prescriptions')} className="bg-green-600 hover:bg-green-700">
                Prescribe This Medication
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {filteredMedications.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Database className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No medications found</h3>
            <p className="text-gray-500 mb-4">No medications match your current search criteria.</p>
            <Button onClick={() => {setSearchTerm(''); setCategoryFilter('all');}}>
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Quick Reference */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Reference Guide</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Cost Legend</h4>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <Badge className="bg-green-100 text-green-800">$</Badge>
                  <span>Low cost (Generic available)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className="bg-yellow-100 text-yellow-800">$$</Badge>
                  <span>Moderate cost</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className="bg-red-100 text-red-800">$$$</Badge>
                  <span>High cost (Brand only)</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Safety Alerts</h4>
              <p className="text-gray-600">Always check for drug interactions, allergies, and contraindications before prescribing.</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Resources</h4>
              <p className="text-gray-600">Database updated daily with FDA alerts and new drug approvals.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
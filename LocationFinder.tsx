import { useState } from 'react';
import { MapPin, Navigation, X, Phone, Clock, Box } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface LocationFinderProps {
  onBack: () => void;
  onConnectBox: () => void;
}

interface RecyclingLocation {
  id: number;
  name: string;
  address: string;
  distance: number;
  hasSmartBox: boolean;
  openNow: boolean;
  hours: string;
  phone: string;
  acceptedMaterials: string[];
}

export function LocationFinder({ onBack, onConnectBox }: LocationFinderProps) {
  const [selectedLocation, setSelectedLocation] = useState<RecyclingLocation | null>(null);

  const locations: RecyclingLocation[] = [
    {
      id: 1,
      name: 'EcoHub Sandton',
      address: '45 Rivonia Road, Sandton, Johannesburg',
      distance: 0.8,
      hasSmartBox: true,
      openNow: true,
      hours: 'Mon-Sat: 7AM-7PM, Sun: 9AM-5PM',
      phone: '+27 11 234 5678',
      acceptedMaterials: ['Plastic', 'Glass', 'Paper', 'Metal', 'Cardboard']
    },
    {
      id: 2,
      name: 'GreenPoint Rosebank',
      address: '123 Oxford Road, Rosebank, Johannesburg',
      distance: 1.5,
      hasSmartBox: true,
      openNow: true,
      hours: 'Mon-Fri: 8AM-6PM, Sat-Sun: 9AM-4PM',
      phone: '+27 11 345 6789',
      acceptedMaterials: ['Plastic', 'Glass', 'Paper', 'Cardboard']
    },
    {
      id: 3,
      name: 'Recycle SA - Fourways',
      address: '78 William Nicol Drive, Fourways',
      distance: 3.2,
      hasSmartBox: false,
      openNow: true,
      hours: 'Mon-Sat: 8AM-5PM',
      phone: '+27 11 456 7890',
      acceptedMaterials: ['Plastic', 'Glass', 'Metal']
    },
    {
      id: 4,
      name: 'Eco Warriors Midrand',
      address: '234 New Road, Midrand',
      distance: 5.7,
      hasSmartBox: true,
      openNow: false,
      hours: 'Mon-Fri: 7AM-6PM, Sat: 8AM-2PM',
      phone: '+27 11 567 8901',
      acceptedMaterials: ['Plastic', 'Glass', 'Paper', 'Metal', 'Cardboard']
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b p-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl">Recycling Locations</h1>
          <p className="text-xs text-gray-500">WasteWiseHub</p>
        </div>
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Map Placeholder */}
      <div className="bg-gray-300 h-64 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-gray-600 mx-auto mb-2" />
            <p className="text-gray-600">Map View</p>
            <p className="text-sm text-gray-500">Showing locations near you</p>
          </div>
        </div>
        {/* Location pins */}
        {locations.slice(0, 3).map((loc, idx) => (
          <div
            key={loc.id}
            className="absolute bg-green-600 text-white p-2 rounded-full shadow-lg cursor-pointer hover:bg-green-700"
            style={{
              top: `${30 + idx * 20}%`,
              left: `${40 + idx * 15}%`
            }}
          >
            <MapPin className="w-6 h-6" />
          </div>
        ))}
      </div>

      {/* Current Location */}
      <div className="p-4 bg-white border-b">
        <div className="flex items-center gap-2 text-gray-600">
          <Navigation className="w-4 h-4" />
          <span className="text-sm">Your location: Sandton, Johannesburg</span>
        </div>
      </div>

      {/* Locations List */}
      <div className="p-4 space-y-4">
        {locations.map((location) => (
          <Card
            key={location.id}
            className={`p-4 cursor-pointer transition-shadow ${
              selectedLocation?.id === location.id ? 'ring-2 ring-green-500' : ''
            }`}
            onClick={() => setSelectedLocation(location)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-medium">{location.name}</h3>
                  {location.hasSmartBox && (
                    <Badge className="bg-purple-100 text-purple-700">
                      <Box className="w-3 h-3 mr-1" />
                      Smart Box
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-2">{location.address}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {location.distance} km away
                  </span>
                  <span className={`flex items-center gap-1 ${location.openNow ? 'text-green-600' : 'text-red-600'}`}>
                    <Clock className="w-4 h-4" />
                    {location.openNow ? 'Open Now' : 'Closed'}
                  </span>
                </div>
              </div>
            </div>

            {selectedLocation?.id === location.id && (
              <div className="mt-4 pt-4 border-t space-y-3">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Accepted Materials:</p>
                  <div className="flex flex-wrap gap-2">
                    {location.acceptedMaterials.map((material) => (
                      <Badge key={material} variant="outline" className="text-xs">
                        {material}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="text-sm">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">{location.hours}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">{location.phone}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button variant="outline" className="flex-1">
                    <Navigation className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                  {location.hasSmartBox && (
                    <Button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onConnectBox();
                      }}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      <Box className="w-4 h-4 mr-2" />
                      Connect to Box
                    </Button>
                  )}
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
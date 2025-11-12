import { useState } from 'react';
import { Camera, X, Check, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface CameraScannerProps {
  onScanComplete: (material: string, kg: number, points: number) => void;
  onBack: () => void;
}

interface ScanResult {
  material: string;
  type: 'Plastic' | 'Glass' | 'Paper' | 'Metal' | 'Cardboard';
  estimatedKg: number;
  recyclable: boolean;
  points: number;
  confidence: number;
  tips?: string;
}

export function CameraScanner({ onScanComplete, onBack }: CameraScannerProps) {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);

  const mockMaterials: ScanResult[] = [
    {
      material: 'Plastic Bottles (PET)',
      type: 'Plastic',
      estimatedKg: 1.2,
      recyclable: true,
      points: 120,
      confidence: 94,
      tips: 'Remove caps and rinse bottles before recycling'
    },
    {
      material: 'Glass Bottles',
      type: 'Glass',
      estimatedKg: 2.8,
      recyclable: true,
      points: 280,
      confidence: 89,
      tips: 'Separate by color if possible'
    },
    {
      material: 'Cardboard Boxes',
      type: 'Cardboard',
      estimatedKg: 3.5,
      recyclable: true,
      points: 350,
      confidence: 96,
      tips: 'Flatten boxes to save space'
    },
    {
      material: 'Aluminum Cans',
      type: 'Metal',
      estimatedKg: 0.8,
      recyclable: true,
      points: 160,
      confidence: 92,
      tips: 'Crush cans to reduce volume'
    },
    {
      material: 'Mixed Paper',
      type: 'Paper',
      estimatedKg: 2.1,
      recyclable: true,
      points: 210,
      confidence: 87,
      tips: 'Keep paper dry and clean'
    },
  ];

  const handleScan = () => {
    setScanning(true);
    setResult(null);

    // Simulate scanning process
    setTimeout(() => {
      const randomResult = mockMaterials[Math.floor(Math.random() * mockMaterials.length)];
      setResult(randomResult);
      setScanning(false);
    }, 2000);
  };

  const handleConfirm = () => {
    if (result) {
      onScanComplete(result.material, result.estimatedKg, result.points);
      onBack();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b p-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl">Scan Material</h1>
          <p className="text-xs text-gray-500">WasteWiseHub</p>
        </div>
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Camera View */}
      <div className="p-6">
        <Card className="overflow-hidden">
          <div className="relative bg-gray-900 aspect-[3/4] flex items-center justify-center">
            {!scanning && !result && (
              <div className="text-center text-white">
                <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="opacity-75">Point camera at recyclable material</p>
              </div>
            )}

            {scanning && (
              <div className="text-center text-white">
                <Loader2 className="w-16 h-16 mx-auto mb-4 animate-spin" />
                <p>Analyzing material...</p>
                <p className="text-sm opacity-75 mt-2">AI estimation in progress</p>
              </div>
            )}

            {result && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-6">
                <div className="bg-white rounded-lg p-6 w-full max-w-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg text-gray-900 mb-2">{result.material}</h3>
                      <div className="flex gap-2 mb-3">
                        {result.recyclable ? (
                          <Badge className="bg-green-100 text-green-700">
                            <Check className="w-3 h-3 mr-1" />
                            Recyclable
                          </Badge>
                        ) : (
                          <Badge className="bg-red-100 text-red-700">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            Not Recyclable
                          </Badge>
                        )}
                        <Badge variant="outline">{result.type}</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-600">Estimated Weight</span>
                      <span className="text-gray-900">{result.estimatedKg} kg</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-600">Estimated Points</span>
                      <span className="text-green-600">+{result.points} pts</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-600">Confidence</span>
                      <span className="text-gray-900">{result.confidence}%</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600">Est. Value</span>
                      <span className="text-gray-900">R {(result.points / 100).toFixed(2)}</span>
                    </div>
                  </div>

                  {result.tips && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                      <p className="text-sm text-blue-900">
                        <strong>Tip:</strong> {result.tips}
                      </p>
                    </div>
                  )}

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <p className="text-xs text-amber-900">
                      📱 This is an estimate. Visit a smart recycling box for accurate weighing and point crediting.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="mt-6 space-y-3">
          {!result && !scanning && (
            <Button onClick={handleScan} className="w-full bg-green-600 hover:bg-green-700">
              <Camera className="w-4 h-4 mr-2" />
              Scan Material
            </Button>
          )}

          {result && (
            <>
              <Button onClick={handleConfirm} className="w-full bg-green-600 hover:bg-green-700">
                <Check className="w-4 h-4 mr-2" />
                Save Estimate
              </Button>
              <Button onClick={() => setResult(null)} variant="outline" className="w-full">
                Scan Again
              </Button>
            </>
          )}
        </div>

        {/* Info */}
        <Card className="mt-6 p-4 bg-blue-50 border-blue-200">
          <h3 className="mb-2 text-blue-900">How it works</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>• Point your camera at the recyclable material</li>
            <li>• AI will estimate the type and weight</li>
            <li>• Get estimated points (100 pts = R1)</li>
            <li>• Take materials to smart box for accurate weighing</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { X, Box, Wifi, Scale, Check, Loader2, Printer, Smartphone } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface SmartBoxConnectionProps {
  onComplete: (material: string, kg: number, points: number) => void;
  onBack: () => void;
}

type Step = 'connecting' | 'depositing' | 'weighing' | 'complete';

interface WeighingResult {
  material: string;
  actualKg: number;
  points: number;
  breakdown: {
    plastic: number;
    glass: number;
    metal: number;
  };
}

export function SmartBoxConnection({ onComplete, onBack }: SmartBoxConnectionProps) {
  const [step, setStep] = useState<Step>('connecting');
  const [hasSmartphone, setHasSmartphone] = useState(true);
  const [result, setResult] = useState<WeighingResult | null>(null);

  useEffect(() => {
    if (step === 'connecting') {
      setTimeout(() => setStep('depositing'), 2000);
    } else if (step === 'depositing') {
      setTimeout(() => setStep('weighing'), 3000);
    } else if (step === 'weighing') {
      setTimeout(() => {
        const mockResult: WeighingResult = {
          material: 'Mixed Recyclables',
          actualKg: 4.3,
          points: 430,
          breakdown: {
            plastic: 1.5,
            glass: 2.1,
            metal: 0.7
          }
        };
        setResult(mockResult);
        setStep('complete');
      }, 2500);
    }
  }, [step]);

  const handleComplete = () => {
    if (result) {
      onComplete(result.material, result.actualKg, result.points);
      onBack();
    }
  };

  const handlePrintReceipt = () => {
    alert('Receipt printing... (Simulated)');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b p-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl">Smart Recycling Box</h1>
          <p className="text-xs text-gray-500">WasteWiseHub</p>
        </div>
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 space-y-6">
        {/* Connection Status */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-full">
                <Box className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h2 className="font-medium">EcoHub Sandton - Box #3</h2>
                <p className="text-sm text-gray-500">45 Rivonia Road</p>
              </div>
            </div>
            {step !== 'connecting' && (
              <Badge className="bg-green-100 text-green-700">
                <Wifi className="w-3 h-3 mr-1" />
                Connected
              </Badge>
            )}
          </div>
        </Card>

        {/* Process Steps */}
        <Card className="p-6">
          {step === 'connecting' && (
            <div className="text-center py-8">
              <Loader2 className="w-16 h-16 mx-auto mb-4 text-green-600 animate-spin" />
              <h3 className="text-lg mb-2">Connecting to Smart Box</h3>
              <p className="text-gray-600">Establishing secure connection...</p>
            </div>
          )}

          {step === 'depositing' && (
            <div className="text-center py-8">
              <div className="bg-blue-100 p-6 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <Box className="w-12 h-12 text-blue-600" />
              </div>
              <h3 className="text-lg mb-2">Deposit Your Materials</h3>
              <p className="text-gray-600 mb-6">Place recyclables in the smart box</p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900">
                  The box will automatically detect and separate materials by type
                </p>
              </div>
            </div>
          )}

          {step === 'weighing' && (
            <div className="text-center py-8">
              <Scale className="w-16 h-16 mx-auto mb-4 text-purple-600 animate-pulse" />
              <h3 className="text-lg mb-2">Weighing Materials</h3>
              <p className="text-gray-600 mb-4">Accurate measurement in progress...</p>
              <div className="space-y-2">
                <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-purple-600 h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
                </div>
                <p className="text-sm text-gray-500">Analyzing composition...</p>
              </div>
            </div>
          )}

          {step === 'complete' && result && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="bg-green-100 p-6 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                  <Check className="w-12 h-12 text-green-600" />
                </div>
                <h3 className="text-lg mb-2">Weighing Complete!</h3>
                <p className="text-gray-600">Accurate measurements recorded</p>
              </div>

              {/* Results */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border-2 border-green-200">
                <div className="text-center mb-4">
                  <p className="text-gray-600 mb-1">Total Points Earned</p>
                  <p className="text-4xl text-green-600 mb-1">+{result.points}</p>
                  <p className="text-gray-500">R {(result.points / 100).toFixed(2)}</p>
                </div>
              </div>

              {/* Breakdown */}
              <div className="space-y-3">
                <h4 className="font-medium">Material Breakdown</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="text-gray-600">Plastic</span>
                    <span className="font-medium">{result.breakdown.plastic} kg</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="text-gray-600">Glass</span>
                    <span className="font-medium">{result.breakdown.glass} kg</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="text-gray-600">Metal</span>
                    <span className="font-medium">{result.breakdown.metal} kg</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded border border-green-200">
                    <span className="font-medium text-gray-900">Total Weight</span>
                    <span className="font-medium text-green-600">{result.actualKg} kg</span>
                  </div>
                </div>
              </div>

              {/* Device Selection */}
              <Card className="p-4 bg-blue-50 border-blue-200">
                <h4 className="mb-3">How would you like to receive confirmation?</h4>
                <div className="space-y-2">
                  <div 
                    onClick={() => setHasSmartphone(true)}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer border-2 ${
                      hasSmartphone ? 'bg-white border-green-500' : 'bg-white border-gray-200'
                    }`}
                  >
                    <Smartphone className="w-5 h-5" />
                    <div className="flex-1">
                      <p className="font-medium">Sync to Smartphone</p>
                      <p className="text-sm text-gray-600">Auto-update your app balance</p>
                    </div>
                    {hasSmartphone && <Check className="w-5 h-5 text-green-600" />}
                  </div>
                  
                  <div 
                    onClick={() => setHasSmartphone(false)}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer border-2 ${
                      !hasSmartphone ? 'bg-white border-green-500' : 'bg-white border-gray-200'
                    }`}
                  >
                    <Printer className="w-5 h-5" />
                    <div className="flex-1">
                      <p className="font-medium">Print Receipt</p>
                      <p className="text-sm text-gray-600">Get a paper receipt with QR code</p>
                    </div>
                    {!hasSmartphone && <Check className="w-5 h-5 text-green-600" />}
                  </div>
                </div>
              </Card>

              {/* Actions */}
              <div className="space-y-3">
                {hasSmartphone ? (
                  <Button onClick={handleComplete} className="w-full bg-green-600 hover:bg-green-700">
                    <Check className="w-4 h-4 mr-2" />
                    Sync to App & Continue
                  </Button>
                ) : (
                  <>
                    <Button onClick={handlePrintReceipt} className="w-full bg-purple-600 hover:bg-purple-700">
                      <Printer className="w-4 h-4 mr-2" />
                      Print Receipt with QR Code
                    </Button>
                    <Button onClick={handleComplete} variant="outline" className="w-full">
                      Continue
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
        </Card>

        {/* Info */}
        {(step === 'connecting' || step === 'depositing') && (
          <Card className="p-4 bg-amber-50 border-amber-200">
            <h4 className="mb-2 text-amber-900">Smart Box Features</h4>
            <ul className="space-y-1 text-sm text-amber-800">
              <li>• Built-in precision scale</li>
              <li>• Automatic material separation</li>
              <li>• Real-time weight measurement</li>
              <li>• Instant points crediting</li>
              <li>• Receipt printing available</li>
            </ul>
          </Card>
        )}
      </div>
    </div>
  );
}
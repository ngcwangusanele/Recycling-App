import { useState } from 'react';
import { Home, Camera, MapPin, User, Scan } from 'lucide-react';
import { HomePage } from './components/HomePage';
import { CameraScanner } from './components/CameraScanner';
import { LocationFinder } from './components/LocationFinder';
import { AccountPage } from './components/AccountPage';
import { SmartBoxConnection } from './components/SmartBoxConnection';

type Tab = 'home' | 'camera' | 'locations' | 'account' | 'smartbox';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [points, setPoints] = useState(2450); // Points balance
  const [transactions, setTransactions] = useState([
    { id: 1, date: '2025-11-10', material: 'Plastic Bottles', kg: 2.5, points: 250, type: 'earn' },
    { id: 2, date: '2025-11-08', material: 'Cardboard', kg: 5.0, points: 500, type: 'earn' },
    { id: 3, date: '2025-11-05', material: 'Glass Bottles', kg: 3.2, points: 320, type: 'earn' },
  ]);

  const addPoints = (material: string, kg: number, newPoints: number) => {
    setPoints(prev => prev + newPoints);
    setTransactions(prev => [
      {
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        material,
        kg,
        points: newPoints,
        type: 'earn'
      },
      ...prev
    ]);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage points={points} onNavigate={setActiveTab} transactions={transactions} />;
      case 'camera':
        return <CameraScanner onScanComplete={addPoints} onBack={() => setActiveTab('home')} />;
      case 'locations':
        return <LocationFinder onBack={() => setActiveTab('home')} onConnectBox={() => setActiveTab('smartbox')} />;
      case 'account':
        return <AccountPage points={points} transactions={transactions} onBack={() => setActiveTab('home')} />;
      case 'smartbox':
        return <SmartBoxConnection onComplete={addPoints} onBack={() => setActiveTab('locations')} />;
      default:
        return <HomePage points={points} onNavigate={setActiveTab} transactions={transactions} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl">
        {renderContent()}
        
        {/* Bottom Navigation */}
        {activeTab !== 'smartbox' && (
          <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 shadow-lg">
            <div className="flex justify-around items-center h-16">
              <button
                onClick={() => setActiveTab('home')}
                className={`flex flex-col items-center justify-center flex-1 h-full ${
                  activeTab === 'home' ? 'text-green-600' : 'text-gray-400'
                }`}
              >
                <Home className="w-6 h-6" />
                <span className="text-xs mt-1">Home</span>
              </button>
              
              <button
                onClick={() => setActiveTab('camera')}
                className={`flex flex-col items-center justify-center flex-1 h-full ${
                  activeTab === 'camera' ? 'text-green-600' : 'text-gray-400'
                }`}
              >
                <Camera className="w-6 h-6" />
                <span className="text-xs mt-1">Scan</span>
              </button>
              
              <button
                onClick={() => setActiveTab('locations')}
                className={`flex flex-col items-center justify-center flex-1 h-full ${
                  activeTab === 'locations' ? 'text-green-600' : 'text-gray-400'
                }`}
              >
                <MapPin className="w-6 h-6" />
                <span className="text-xs mt-1">Locations</span>
              </button>
              
              <button
                onClick={() => setActiveTab('account')}
                className={`flex flex-col items-center justify-center flex-1 h-full ${
                  activeTab === 'account' ? 'text-green-600' : 'text-gray-400'
                }`}
              >
                <User className="w-6 h-6" />
                <span className="text-xs mt-1">Account</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

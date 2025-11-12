import { Camera, MapPin, QrCode, Recycle, TrendingUp, Gift } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface HomePageProps {
  points: number;
  onNavigate: (tab: 'home' | 'camera' | 'locations' | 'account' | 'smartbox') => void;
  transactions: any[];
}

export function HomePage({ points, onNavigate, transactions }: HomePageProps) {
  const rands = (points / 100).toFixed(2); // 100 points = R1

  return (
    <div className="pb-20 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 rounded-b-3xl">
        <div className="mb-6">
          <h1 className="text-2xl mb-1">WasteWiseHub</h1>
          <p className="text-green-100 text-sm italic">Turning Every Toss into Treasure</p>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-green-100 text-sm">Your Balance</p>
            <h2 className="text-4xl mt-1">R {rands}</h2>
            <p className="text-green-100 text-sm mt-1">{points.toLocaleString()} points</p>
          </div>
          <div className="bg-white/20 p-4 rounded-full">
            <Recycle className="w-8 h-8" />
          </div>
        </div>
        
        <Button 
          onClick={() => onNavigate('account')}
          className="w-full bg-white text-green-600 hover:bg-green-50 mt-4"
        >
          <QrCode className="w-4 h-4 mr-2" />
          Show Redemption QR Code
        </Button>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mt-6">
        <h2 className="text-lg mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4">
          <Card 
            className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate('camera')}
          >
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-100 p-3 rounded-full mb-3">
                <Camera className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="mb-1">Scan Material</h3>
              <p className="text-gray-500 text-sm">Estimate recyclables</p>
            </div>
          </Card>

          <Card 
            className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate('locations')}
          >
            <div className="flex flex-col items-center text-center">
              <div className="bg-blue-100 p-3 rounded-full mb-3">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="mb-1">Find Location</h3>
              <p className="text-gray-500 text-sm">Nearest recycling box</p>
            </div>
          </Card>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 mt-6">
        <Card className="p-4 bg-gradient-to-r from-emerald-50 to-green-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">This Month</p>
              <p className="text-2xl text-green-600 mt-1">
                {transactions.slice(0, 3).reduce((acc, t) => acc + t.kg, 0).toFixed(1)} kg
              </p>
              <p className="text-gray-500 text-sm mt-1">Materials recycled</p>
            </div>
            <div className="bg-green-100 p-4 rounded-full">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="px-6 mt-6">
        <h2 className="text-lg mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {transactions.slice(0, 3).map((transaction) => (
            <Card key={transaction.id} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Recycle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">{transaction.material}</p>
                    <p className="text-sm text-gray-500">{transaction.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-green-600">+{transaction.points} pts</p>
                  <p className="text-sm text-gray-500">{transaction.kg} kg</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Redemption Partners */}
      <div className="px-6 mt-6 mb-6">
        <h2 className="text-lg mb-4">Redemption Partners</h2>
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <Gift className="w-5 h-5 text-purple-600" />
            <p>Redeem your points at:</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Pick n Pay', 'Checkers', 'Woolworths', 'Spar', 'Shoprite'].map((store) => (
              <span key={store} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                {store}
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
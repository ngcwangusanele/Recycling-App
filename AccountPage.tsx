import { useState } from 'react';
import { X, QrCode, Download, Share2, ChevronDown, ChevronUp, User, History } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { QRCodeSVG } from 'qrcode.react';

interface AccountPageProps {
  points: number;
  transactions: any[];
  onBack: () => void;
}

export function AccountPage({ points, transactions, onBack }: AccountPageProps) {
  const [showQR, setShowQR] = useState(false);
  const [showAllTransactions, setShowAllTransactions] = useState(false);

  const rands = (points / 100).toFixed(2);
  const userId = 'ZA-RC-' + Math.random().toString(36).substring(2, 9).toUpperCase();
  
  const qrData = JSON.stringify({
    userId: userId,
    points: points,
    amount: rands,
    timestamp: new Date().toISOString()
  });

  const displayedTransactions = showAllTransactions ? transactions : transactions.slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b p-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl">My Account</h1>
          <p className="text-xs text-gray-500">WasteWiseHub</p>
        </div>
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 space-y-6">
        {/* Profile Card */}
        <Card className="p-6 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white/20 p-4 rounded-full">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl">Eco Warrior</h2>
              <p className="text-green-100 text-sm">Member ID: {userId}</p>
            </div>
          </div>
          
          <div className="bg-white/10 rounded-lg p-4">
            <p className="text-green-100 text-sm mb-1">Available Balance</p>
            <p className="text-3xl mb-1">R {rands}</p>
            <p className="text-green-100 text-sm">{points.toLocaleString()} points</p>
          </div>
        </Card>

        {/* QR Code Section */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg">Redemption QR Code</h3>
            <Button
              onClick={() => setShowQR(!showQR)}
              variant="outline"
              size="sm"
            >
              {showQR ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </Button>
          </div>

          {showQR && (
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-lg border-2 border-gray-200 flex justify-center">
                <QRCodeSVG value={qrData} size={200} level="H" />
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900 mb-3">
                  <strong>How to redeem:</strong>
                </p>
                <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                  <li>Show this QR code at any partner store</li>
                  <li>Cashier scans the code</li>
                  <li>Select amount to redeem</li>
                  <li>Discount applied to your purchase</li>
                </ol>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Save QR
                </Button>
                <Button variant="outline" className="flex-1">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <p className="font-medium text-purple-900 mb-2">Partner Stores:</p>
                <div className="flex flex-wrap gap-2">
                  {['Pick n Pay', 'Checkers', 'Woolworths', 'Spar', 'Shoprite', 'Makro'].map((store) => (
                    <span key={store} className="bg-white text-purple-700 px-3 py-1 rounded-full text-sm border border-purple-200">
                      {store}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Transaction History */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <History className="w-5 h-5 text-gray-600" />
            <h3 className="text-lg">Transaction History</h3>
          </div>

          <div className="space-y-3">
            {displayedTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{transaction.material}</p>
                  <p className="text-sm text-gray-500">{transaction.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-green-600 font-medium">+{transaction.points} pts</p>
                  <p className="text-sm text-gray-500">{transaction.kg} kg</p>
                </div>
              </div>
            ))}

            {transactions.length > 5 && (
              <Button
                onClick={() => setShowAllTransactions(!showAllTransactions)}
                variant="outline"
                className="w-full"
              >
                {showAllTransactions ? (
                  <>
                    <ChevronUp className="w-4 h-4 mr-2" />
                    Show Less
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4 mr-2" />
                    Show All ({transactions.length} total)
                  </>
                )}
              </Button>
            )}
          </div>
        </Card>

        {/* Stats Card */}
        <Card className="p-6 bg-gradient-to-r from-emerald-50 to-green-50">
          <h3 className="text-lg mb-4">Your Impact</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-2xl text-green-600">
                {transactions.reduce((acc, t) => acc + t.kg, 0).toFixed(1)} kg
              </p>
              <p className="text-sm text-gray-600">Total Recycled</p>
            </div>
            <div>
              <p className="text-2xl text-green-600">
                {transactions.length}
              </p>
              <p className="text-sm text-gray-600">Transactions</p>
            </div>
            <div>
              <p className="text-2xl text-green-600">
                R {((transactions.reduce((acc, t) => acc + t.points, 0)) / 100).toFixed(2)}
              </p>
              <p className="text-sm text-gray-600">Total Earned</p>
            </div>
            <div>
              <p className="text-2xl text-green-600">
                {Math.round(transactions.reduce((acc, t) => acc + t.kg, 0) * 2.1)}
              </p>
              <p className="text-sm text-gray-600">CO₂ Saved (kg)</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
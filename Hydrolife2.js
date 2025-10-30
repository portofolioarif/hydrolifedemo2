import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function HydroLifeApp() {
  const [screen, setScreen] = useState('login');
  const [username, setUsername] = useState('');

  const veggies = [
    { name: 'Selada Romaine', emoji: '🥬', desc: 'Hidroponik • 250 g • Rp 12.000' },
    { name: 'Bayam Hijau', emoji: '🌿', desc: 'Hidroponik • 300 g • Rp 9.500' },
    { name: 'Timun Mini', emoji: '🥒', desc: 'Hidroponik • 500 g • Rp 14.000' },
  ];

  return (
    <div className="min-h-screen flex justify-center items-start bg-gradient-to-b from-green-900 via-green-700 to-green-900 p-4">
      <div className="w-full max-w-sm bg-white rounded-3xl overflow-hidden shadow-2xl">
        {screen === 'login' && (
          <div className="p-6 text-center">
            <h1 className="text-2xl font-bold text-green-800 mb-2">HydroLife</h1>
            <img
              src="https://images.unsplash.com/photo-1524592714635-0f0654e20314?q=80&w=800&auto=format&fit=crop"
              alt="hydroponic"
              className="rounded-2xl mb-4"
            />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border-2 border-green-300 rounded-xl p-2 mb-2 focus:outline-none focus:border-green-600"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full border-2 border-green-300 rounded-xl p-2 mb-4 focus:outline-none focus:border-green-600"
            />
            <Button className="w-full bg-green-700 hover:bg-green-800" onClick={() => setScreen('home')}>
              Masuk
            </Button>
          </div>
        )}

        {screen === 'home' && (
          <div className="p-6 text-center">
            <h2 className="text-xl font-bold text-green-800 mb-4">Selamat Datang {username || ''} 👋</h2>
            <div className="grid grid-cols-2 gap-4">
              <Card onClick={() => setScreen('map')} className="cursor-pointer hover:shadow-lg">
                <CardContent className="flex flex-col items-center justify-center py-6">
                  <span className="text-4xl">🗺️</span>
                  <p className="font-semibold mt-2">Peta</p>
                </CardContent>
              </Card>
              <Card onClick={() => setScreen('veggies')} className="cursor-pointer hover:shadow-lg">
                <CardContent className="flex flex-col items-center justify-center py-6">
                  <span className="text-4xl">🥬</span>
                  <p className="font-semibold mt-2">Sayuran</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {screen === 'map' && (
          <div className="p-4">
            <Button variant="outline" onClick={() => setScreen('home')} className="mb-3">← Kembali</Button>
            <h2 className="text-lg font-bold mb-3 text-green-800">Peta Kondisi</h2>
            <img
              src="https://images.unsplash.com/photo-1612151584806-7e6d89c728d2?q=80&w=800&auto=format&fit=crop"
              alt="map"
              className="rounded-xl mb-4"
            />
            <Card className="bg-green-50">
              <CardContent>
                <p className="font-semibold">Status Wilayah Anda</p>
                <p className="text-sm text-gray-600 mb-3">Risiko sedang • Akses distribusi: baik • Estimasi 2–4 jam</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button className="bg-green-700 hover:bg-green-800" onClick={() => setScreen('veggies')}>
                    Lihat Sayuran
                  </Button>
                  <Button variant="outline">Detail Peta</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {screen === 'veggies' && (
          <div className="p-4">
            <Button variant="outline" onClick={() => setScreen('home')} className="mb-3">← Kembali</Button>
            <h2 className="text-lg font-bold text-green-800 mb-4">Daftar Sayuran</h2>
            <div className="space-y-3">
              {veggies.map((v) => (
                <Card key={v.name}>
                  <CardContent className="flex gap-3 items-center p-3">
                    <div className="text-4xl">{v.emoji}</div>
                    <div className="flex-1">
                      <p className="font-semibold">{v.name}</p>
                      <p className="text-sm text-gray-600">{v.desc}</p>
                      <div className="flex gap-2 mt-2">
                        <Button size="sm" className="bg-green-700 hover:bg-green-800" onClick={() => alert(`Membeli ${v.name}`)}>
                          Beli
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => alert(`Mengantar ${v.name}`)}>
                          Antar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

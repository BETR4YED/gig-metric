import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import GpsModal from './components/GpsModal';

const GigMetricApp = () => {
  const [activeTab, setActiveTab] = useState('gigmetric');
  const [formData, setFormData] = useState({
    platform: 'Swiggy / Zomato',
    grossEarnings: 1500,
    distanceKm: 65,
    hoursWorked: 7,
    fuelPrice: 102,
    mileage: 45,
    maintenancePerKm: 1.5
  });
  const [results, setResults] = useState(null);
  const [showGpsModal, setShowGpsModal] = useState(false);
  const [gpsPosition, setGpsPosition] = useState(null);
  const navigate = useNavigate();

  const platforms = [
    { value: 'Swiggy / Zomato', label: 'Food Delivery (Swiggy/Zomato)' },
    { value: 'Zepto / Instamart', label: 'Quick Commerce (Zepto/Blinkit)' },
    { value: 'Rapido / Uber Moto', label: 'Bike Taxi (Rapido/Uber)' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
  };

  const calculateExpenses = () => {
    const { distanceKm, fuelPrice, mileage, maintenancePerKm, grossEarnings } = formData;
    const fuelCost = (distanceKm / mileage) * fuelPrice;
    const maintenanceCost = distanceKm * maintenancePerKm;
    const totalExpenses = fuelCost + maintenanceCost;
    const netProfit = grossEarnings - totalExpenses;
    const hourlyRate = formData.hoursWorked > 0 ? netProfit / formData.hoursWorked : 0;
    const profitMargin = grossEarnings > 0 ? (netProfit / grossEarnings) * 100 : 0;
    const costPerKm = distanceKm > 0 ? totalExpenses / distanceKm : 0;

    return {
      fuelCost: Math.round(fuelCost),
      maintenanceCost: Math.round(maintenanceCost),
      totalExpenses: Math.round(totalExpenses),
      netProfit: Math.round(netProfit),
      hourlyRate: Math.round(hourlyRate),
      profitMargin: Math.round(profitMargin),
      costPerKm: costPerKm.toFixed(2)
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const results = calculateExpenses();
    setResults(results);

    if (localStorage.getItem('token')) {
      try {
        await axios.post('/api/calculate', {
          ...formData,
          ...results
        });
      } catch (error) {
        console.error('Failed to save calculation');
      }
    }
  };

  const formatCurrency = (val) => {
    return '₹ ' + val.toLocaleString('en-IN');
  };

  const handleGpsSuccess = (gpsData) => {
    setGpsPosition({
      latitude: gpsData.latitude,
      longitude: gpsData.longitude,
      accuracy: gpsData.accuracy,
      distance: gpsData.distance
    });
    // Use the GPS-estimated distance or fall back to current value
    if (gpsData.distance && gpsData.distance > 0) {
      setFormData(prev => ({ ...prev, distanceKm: gpsData.distance }));
    }
  };

  const handleGpsError = (error) => {
    console.error('GPS Error:', error);
    alert('Unable to retrieve location: ' + error);
  };

  const handleLogin = () => navigate('/login');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-slate-900 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-green-500 to-emerald-400 p-2.5 rounded-xl text-slate-900 font-bold shadow-lg">
              <span className="text-xl font-bold">G</span>
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">GigMetric</h1>
              <p className="text-xs text-slate-400">Gig Worker Earnings Calculator</p>
            </div>
          </div>
          <button onClick={handleLogin} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl font-semibold transition-all">
            Login / Dashboard
          </button>
        </div>
      </header>

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8">
        <section className="space-y-6">
          <div className="bg-gradient-to-r from-slate-900 to-indigo-950 rounded-2xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-8 translate-y-8">
              <span className="text-9xl font-bold">G</span>
            </div>
            <div className="max-w-2xl">
              <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-500/30">
                Gig Worker Earnings Intelligence
              </span>
              <h2 className="text-3xl font-black mt-3">Know Your True Earnings</h2>
              <p className="text-slate-300 mt-2 text-sm">
                Calculate actual net profit after fuel, maintenance, commissions, and wear-and-tear.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Input Form */}
            <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <h3 className="font-bold text-lg text-slate-800 border-b pb-3 flex items-center justify-between">
                <span>Shift Parameters</span>
                <span className="text-emerald-600">•</span>
              </h3>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Platform</label>
                <select value={formData.platform} onChange={handleChange} name="platform" className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none">
                  {platforms.map(p => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Gross Earnings (₹)</label>
                <input type="number" name="grossEarnings" value={formData.grossEarnings} onChange={handleChange} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Distance Covered (km)</label>
                <div className="flex gap-2">
                  <input type="number" name="distanceKm" value={formData.distanceKm} onChange={handleChange} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none" />
                  <button onClick={() => setShowGpsModal(true)} className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2.5 rounded-xl text-sm font-medium">
                    📍 GPS
                  </button>
                </div>
                <p className="text-xs text-slate-500 mt-1">Click GPS to auto-track distance via device location</p>
                {gpsPosition && (
                  <div className="mt-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                    <p className="text-xs text-emerald-800">
                      <span className="font-medium">GPS Detected:</span> Lat: {gpsPosition.latitude.toFixed(4)}, Lng: {gpsPosition.longitude.toFixed(4)}
                    </p>
                    <p className="text-xs text-emerald-600 mt-1">
                      Estimated distance: <span className="font-semibold">{gpsPosition.distance} km</span> (signal accuracy: {gpsPosition.accuracy}m)
                    </p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Hours Worked</label>
                <input type="number" name="hoursWorked" value={formData.hoursWorked} onChange={handleChange} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Fuel Price (₹/L)</label>
                <input type="number" name="fuelPrice" value={formData.fuelPrice} onChange={handleChange} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Mileage (km/L)</label>
                <input type="number" name="mileage" value={formData.mileage} onChange={handleChange} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Maintenance & Wear (₹/km)</label>
                <input type="number" step="0.5" name="maintenancePerKm" value={formData.maintenancePerKm} onChange={handleChange} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>

              <button onClick={handleSubmit} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-all shadow-md">
                Calculate Earnings
              </button>
            </div>

            {/* Results */}
            <div className="lg:col-span-2 space-y-6">
              {results && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                      <span className="text-xs font-bold uppercase text-slate-400">Net Profit</span>
                      <div className="text-3xl font-extrabold text-emerald-600 mt-2">{formatCurrency(results.netProfit)}</div>
                      <p className="text-xs text-slate-500 mt-1">After all operating expenses</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                      <span className="text-xs font-bold uppercase text-slate-400">Net Hourly Rate</span>
                      <div className="text-3xl font-extrabold text-slate-800 mt-2">{formatCurrency(results.hourlyRate)}</div>
                      <p className="text-xs text-slate-500 mt-1">Real earnings per hour</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                      <span className="text-xs font-bold uppercase text-slate-400">Total Expenses</span>
                      <div className="text-3xl font-extrabold text-rose-600 mt-2">{formatCurrency(results.totalExpenses)}</div>
                      <p className="text-xs text-slate-500 mt-1">Fuel + Maintenance</p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                    <h4 className="font-bold text-slate-800 border-b pb-2">Expense Breakdown Analysis</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm font-semibold mb-1">
                          <span className="text-slate-600">🔥 Fuel Cost</span>
                          <span>{formatCurrency(results.fuelCost)}</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                          <div className="bg-amber-500 h-full rounded-full" style={{ width: `${Math.min(100, (results.fuelCost / (results.totalExpenses || 1)) * 100)}%` }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm font-semibold mb-1">
                          <span className="text-slate-600">🔧 Maintenance & Depreciation</span>
                          <span>{formatCurrency(results.maintenanceCost)}</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                          <div className="bg-blue-500 h-full rounded-full" style={{ width: `${Math.min(100, (results.maintenanceCost / (results.totalExpenses || 1)) * 100)}%` }}></div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start space-x-3 mt-4">
                      <span className="text-emerald-600 text-lg mt-0.5">ℹ️</span>
                      <div className="text-sm text-emerald-900">
                        <span className="font-bold">Pro-tip for {formData.platform}:</span> Your profit margin is <span className="font-bold">{results.profitMargin}%</span>. Operating cost per km is <span className="font-bold">{results.costPerKm}</span>/km.
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto py-6 text-center text-xs text-slate-500">
        <p>GigMetric – © 2024 | Built for Gig Economy Workers</p>
      </footer>

      <GpsModal
        isOpen={showGpsModal}
        onClose={() => setShowGpsModal(false)}
        onGpsSuccess={handleGpsSuccess}
        onGpsError={handleGpsError}
      />
    </div>
  );
};

export default GigMetricApp;
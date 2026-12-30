import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { jsPDF } from 'jspdf';

export default function Dashboard() {
  const [calculations, setCalculations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    fetchHistory();
  }, [navigate]);

  const fetchHistory = async () => {
    try {
      const { data } = await axios.get('/api/history');
      setCalculations(data);
    } catch (err) {
      setError('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  const exportToPdf = () => {
    const doc = new jsPDF();
    doc.text('GigMetric Earnings Report', 20, 20);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 30);

    calculations.forEach((calc, idx) => {
      const y = 40 + idx * 20;
      doc.text(`${calc.platform}`, 20, y);
      doc.text(`Net Profit: ₹${calc.netProfit} | Expenses: ₹${calc.totalExpenses}`, 20, y + 5);
    });

    doc.save('gig-metric-report.pdf');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    navigate('/');
  };

  const formatCurrency = (val) => {
    return '₹ ' + Number(val).toLocaleString('en-IN');
  };

  if (loading) return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-slate-900 text-white p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Dashboard</h1>
          <button onClick={handleLogout} className="bg-rose-600 hover:bg-rose-700 px-4 py-2 rounded-xl text-sm font-semibold">Logout</button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Your Calculations</h2>
          {calculations.length > 0 && (
            <button onClick={exportToPdf} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-semibold">
              Export PDF
            </button>
          )}
        </div>

        {error && <div className="bg-rose-100 text-rose-700 p-3 rounded-xl mb-4">{error}</div>}

        {calculations.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center">
            <p className="text-slate-500">No calculations yet. Start from the main page!</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {calculations.map(calc => (
              <div key={calc.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-slate-800">{calc.platform}</h3>
                    <p className="text-sm text-slate-500">{new Date(calc.created_at).toLocaleString()}</p>
                  </div>
                  <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {calc.profit_margin}% margin
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-xs text-slate-400">Net Profit</p>
                    <p className="font-bold text-emerald-600">{formatCurrency(calc.netProfit)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Expenses</p>
                    <p className="font-bold text-rose-600">{formatCurrency(calc.totalExpenses)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">/Hour</p>
                    <p className="font-bold text-slate-800">{formatCurrency(calc.hourlyRate)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
'use client';
import { useState } from 'react';

const INDUSTRIES = ['Manufacturing', 'Retail', 'Technology', 'Healthcare', 'Automotive', 'Food & Beverage', 'Pharmaceuticals', 'Energy'];
const RISK_TYPES = ['Supplier Risk', 'Logistics Disruption', 'Demand Volatility', 'Geopolitical', 'Regulatory', 'Climate/Natural Disaster', 'Currency/FX', 'Raw Material Shortage'];

export default function SupplyChainRiskPage() {
  const [company, setCompany] = useState('');
  const [industry, setIndustry] = useState('Manufacturing');
  const [suppliers, setSuppliers] = useState('');
  const [riskTypes, setRiskTypes] = useState<string[]>(['Supplier Risk', 'Logistics Disruption']);
  const [regions, setRegions] = useState('');
  const [concentration, setConcentration] = useState('Medium');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const toggleRisk = (r: string) =>
    setRiskTypes(prev => prev.includes(r) ? prev.filter(x => x !== r) : [...prev, r]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company) { setError('Company name is required.'); return; }
    setError('');
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company, industry, suppliers, riskTypes, regions, concentration }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || 'No output.');
    } catch { setError('Request failed.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-orange-400 text-sm font-medium">Enterprise AI</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Supply Chain Risk Assessment</h1>
          <p className="text-gray-400 text-sm">Generate comprehensive supply chain disruption risk reports</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <form onSubmit={handleSubmit} className="space-y-5 bg-white/5 border border-white/10 rounded-2xl p-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Company Name *</label>
              <input value={company} onChange={e => setCompany(e.target.value)} placeholder="Acme Manufacturing" required
                className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Industry</label>
                <select value={industry} onChange={e => setIndustry(e.target.value)}
                  className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500/50">
                  {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Supplier Concentration</label>
                <select value={concentration} onChange={e => setConcentration(e.target.value)}
                  className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500/50">
                  {['Very Low', 'Low', 'Medium', 'High', 'Very High'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Key Suppliers (one per line)</label>
              <textarea value={suppliers} onChange={e => setSuppliers(e.target.value)} rows={3}
                placeholder="Supplier A — Electronics — China\nSupplier B — Steel — Germany\nSupplier C — Packaging — USA"
                className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Risk Categories</label>
              <div className="flex flex-wrap gap-2">
                {RISK_TYPES.map(r => (
                  <button key={r} type="button" onClick={() => toggleRisk(r)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${riskTypes.includes(r) ? 'bg-orange-500/20 border-orange-500/50 text-orange-300' : 'bg-gray-800/40 border-white/10 text-gray-400 hover:border-white/20'}`}>
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Operating Regions</label>
              <input value={regions} onChange={e => setRegions(e.target.value)} placeholder="North America, Southeast Asia, EU"
                className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button type="submit" disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-500/40 text-white font-semibold py-3 rounded-xl text-sm transition-colors">
              {loading ? 'Analyzing...' : 'Generate Risk Assessment'}
            </button>
          </form>

          <div className="space-y-4">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-sm font-medium text-gray-300 mb-3">Risk Assessment Report</h3>
              {loading ? (
                <div className="flex flex-col items-center justify-center h-48 gap-3">
                  <div className="w-8 h-8 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
                  <p className="text-gray-500 text-sm">Assessing supply chain risks...</p>
                </div>
              ) : output ? (
                <pre className="text-xs text-gray-300 whitespace-pre-wrap font-mono bg-gray-900/60 rounded-lg p-4 max-h-96 overflow-y-auto">{output}</pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-center">
                  <div className="text-3xl mb-3">🔗</div>
                  <p className="text-gray-500 text-sm">Your risk assessment will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

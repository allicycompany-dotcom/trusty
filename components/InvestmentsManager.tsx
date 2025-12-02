
import React, { useState } from 'react';
import { ChevronLeft, Plus, Trash2, PieChart, TrendingUp, DollarSign, Calendar } from './Icons';
import { InvestmentItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface InvestmentsManagerProps {
  investments: InvestmentItem[];
  onAdd: (item: InvestmentItem) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
}

const InvestmentsManager: React.FC<InvestmentsManagerProps> = ({ investments, onAdd, onDelete, onBack }) => {
  const { t } = useLanguage();
  
  // Form State
  const [form, setForm] = useState({
    name: '',
    code: '',
    type: '',
    value: '',
    originalValue: '',
  });

  const handleAdd = () => {
    if (!form.name || !form.value) return;
    
    const currentVal = parseFloat(form.value.replace(',', '.'));
    const originalVal = parseFloat(form.originalValue.replace(',', '.') || form.value.replace(',', '.'));
    
    if (isNaN(currentVal)) return;

    onAdd({
      id: Date.now().toString(),
      name: form.name,
      code: form.code || form.name.substring(0, 3).toUpperCase(),
      type: form.type || 'Asset',
      value: currentVal,
      originalValue: originalVal,
      startDate: new Date().toISOString()
    });
    
    setForm({ name: '', code: '', type: '', value: '', originalValue: '' });
  };

  const totalInvested = investments.reduce((acc, curr) => acc + curr.value, 0);
  const totalOriginal = investments.reduce((acc, curr) => acc + curr.originalValue, 0);
  const totalProfit = totalInvested - totalOriginal;
  const totalRoi = totalOriginal > 0 ? (totalProfit / totalOriginal) * 100 : 0;

  return (
    <div className="min-h-screen bg-[#0C0C0C] animate-fade-in flex flex-col text-white">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[#0C0C0C]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={onBack} className="group flex items-center gap-2 text-gray-500 hover:text-white transition-colors">
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs uppercase tracking-widest">Back</span>
          </button>
          <h1 className="font-display font-light text-xl text-white tracking-widest uppercase">{t('investments.title')}</h1>
          <div className="w-10"></div>
        </div>
      </div>

      <main className="flex-grow max-w-4xl mx-auto w-full px-6 py-10 space-y-12">
        
        {/* Dashboard Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="glass-card p-6 rounded-sm border border-[#F2C94C]/20 shadow-[0_0_30px_rgba(212,175,55,0.05)]">
              <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] mb-2">{t('investments.listTitle')}</p>
              <div className="flex items-baseline gap-2">
                 <span className="text-2xl font-display font-light text-white">R$</span>
                 <span className="text-4xl font-display font-bold text-white tracking-tighter">
                   {totalInvested.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                 </span>
              </div>
           </div>
           
           <div className="glass-card p-6 rounded-sm border border-white/5 flex flex-col justify-center">
              <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] mb-2">{t('investments.roi')}</p>
              <div className="flex items-center gap-4">
                 <span className={`text-4xl font-display font-bold tracking-tighter ${totalProfit >= 0 ? 'text-[#F2C94C]' : 'text-red-500'}`}>
                    {totalProfit >= 0 ? '+' : ''} {totalRoi.toFixed(1)}%
                 </span>
                 <span className={`text-sm font-mono ${totalProfit >= 0 ? 'text-green-500' : 'text-red-400'}`}>
                    ({totalProfit >= 0 ? '+' : ''} R$ {Math.abs(totalProfit).toLocaleString('pt-BR', { maximumFractionDigits: 0 })})
                 </span>
              </div>
           </div>
        </div>

        {/* Add Form */}
        <div className="bg-[#121212] border border-white/5 p-6 rounded-sm space-y-6">
           <div className="flex items-center gap-2 mb-2">
              <div className="p-1 bg-[#F2C94C] rounded-full"></div>
              <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em]">{t('investments.addTitle')}</h3>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <InputGroup label="Name" icon={<PieChart size={16} />}>
                  <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder={t('investments.namePlaceholder')} className="premium-input" />
              </InputGroup>
              <InputGroup label="Code/Ticker" icon={<TrendingUp size={16} />}>
                  <input type="text" value={form.code} onChange={e => setForm({...form, code: e.target.value})} placeholder={t('investments.codePlaceholder')} className="premium-input uppercase" />
              </InputGroup>
              <InputGroup label="Type" icon={<PieChart size={16} />}>
                  <input type="text" value={form.type} onChange={e => setForm({...form, type: e.target.value})} placeholder={t('investments.typePlaceholder')} className="premium-input" />
              </InputGroup>
              <InputGroup label="Current Value" icon={<DollarSign size={16} />}>
                  <input type="number" value={form.value} onChange={e => setForm({...form, value: e.target.value})} placeholder="0.00" className="premium-input" />
              </InputGroup>
              <InputGroup label="Original Cost" icon={<DollarSign size={16} />}>
                  <input type="number" value={form.originalValue} onChange={e => setForm({...form, originalValue: e.target.value})} placeholder="0.00" className="premium-input" />
              </InputGroup>
              <div className="flex items-end">
                 <button onClick={handleAdd} className="w-full h-[50px] bg-[#F2C94C] text-[#0C0C0C] font-display font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-all shadow-lg rounded-sm">
                    {t('investments.addButton')}
                 </button>
              </div>
           </div>
        </div>

        {/* List */}
        <div className="space-y-4">
           {investments.length === 0 && <p className="text-gray-600 text-center italic py-10">{t('investments.emptyState')}</p>}
           
           <div className="grid grid-cols-1 gap-3">
              {investments.map((inv) => {
                 const profit = inv.value - inv.originalValue;
                 const roi = inv.originalValue > 0 ? (profit / inv.originalValue) * 100 : 0;
                 return (
                    <div key={inv.id} className="group bg-[#161616] p-4 rounded-sm border border-white/5 hover:border-[#F2C94C]/40 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-black border border-white/10 flex items-center justify-center text-[#F2C94C] font-bold font-display text-xs rounded-sm">
                             {inv.code}
                          </div>
                          <div>
                             <p className="text-white font-medium text-sm tracking-wide">{inv.name}</p>
                             <p className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">{inv.type}</p>
                          </div>
                       </div>

                       <div className="flex items-center justify-between md:gap-10 flex-1 md:flex-none border-t md:border-t-0 border-white/5 pt-4 md:pt-0">
                          <div className="text-right">
                             <p className="text-[10px] text-gray-600 uppercase tracking-widest">Current</p>
                             <p className="text-white font-mono text-sm">R$ {inv.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                          </div>
                          <div className="text-right">
                             <p className="text-[10px] text-gray-600 uppercase tracking-widest">ROI</p>
                             <p className={`font-mono text-sm font-bold ${roi >= 0 ? 'text-[#F2C94C]' : 'text-red-500'}`}>
                                {roi >= 0 ? '+' : ''}{roi.toFixed(1)}%
                             </p>
                          </div>
                          <button onClick={() => onDelete(inv.id)} className="p-2 text-gray-700 hover:text-red-500 transition-colors">
                             <Trash2 size={16} />
                          </button>
                       </div>
                    </div>
                 );
              })}
           </div>
        </div>
      </main>
    </div>
  );
};

const InputGroup: React.FC<{ label: string, icon: React.ReactNode, children: React.ReactNode }> = ({ label, icon, children }) => (
  <div className="group">
     <label className="text-[10px] text-gray-500 uppercase tracking-widest mb-2 block group-focus-within:text-[#F2C94C] transition-colors">{label}</label>
     <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-[#F2C94C] transition-colors">
           {icon}
        </div>
        {children}
     </div>
     <style>{`
        .premium-input {
           width: 100%;
           background-color: #0C0C0C;
           border: 1px solid rgba(255,255,255,0.1);
           color: white;
           font-size: 0.875rem;
           padding: 14px 14px 14px 40px;
           border-radius: 2px;
           outline: none;
           transition: all 0.3s;
        }
        .premium-input:focus {
           border-color: #F2C94C;
           box-shadow: 0 0 15px rgba(242,201,76,0.1);
        }
     `}</style>
  </div>
);

export default InvestmentsManager;

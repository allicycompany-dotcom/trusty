
import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Plus, 
  CandlestickChart, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Filter, 
  Search, 
  Bell, 
  Activity, 
  Target, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  BarChart2,
  X,
  Trash2,
  CheckCircle,
  Clock
} from './Icons';
import { Trade, TradeType, TradeCategory } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface TraderZoneProps {
  trades: Trade[];
  onAddTrade: (trade: Trade) => void;
  onDeleteTrade: (id: string) => void;
  onBack: () => void;
}

const TraderZone: React.FC<TraderZoneProps> = ({ trades, onAddTrade, onDeleteTrade, onBack }) => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'ALL' | TradeCategory>('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Trade Form State
  const [newTrade, setNewTrade] = useState<{
    asset: string;
    category: TradeCategory;
    type: TradeType;
    entryPrice: string;
    quantity: string;
    targetPrice: string;
  }>({
    asset: '',
    category: 'CRYPTO',
    type: 'LONG',
    entryPrice: '',
    quantity: '',
    targetPrice: ''
  });

  // Derived Calculations
  const filteredTrades = filter === 'ALL' ? trades : trades.filter(t => t.category === filter);
  
  const calculatePnL = (trade: Trade) => {
    const diff = trade.currentPrice - trade.entryPrice;
    const value = diff * trade.quantity;
    return trade.type === 'LONG' ? value : -value;
  };

  const calculatePnLPercent = (trade: Trade) => {
    const diff = trade.currentPrice - trade.entryPrice;
    const percent = (diff / trade.entryPrice) * 100;
    return trade.type === 'LONG' ? percent : -percent;
  };

  const totalEquity = trades.reduce((acc, trade) => acc + (trade.currentPrice * trade.quantity), 0);
  const totalPnL = trades.reduce((acc, trade) => acc + calculatePnL(trade), 0);
  const winRate = trades.length > 0 
    ? (trades.filter(t => calculatePnL(t) > 0).length / trades.length) * 100 
    : 0;

  // Chart Data Simulation (Last 7 days logic would go here, mock for now)
  const chartData = [
    { name: 'Mon', value: totalEquity * 0.95 },
    { name: 'Tue', value: totalEquity * 0.98 },
    { name: 'Wed', value: totalEquity * 0.97 },
    { name: 'Thu', value: totalEquity * 1.02 },
    { name: 'Fri', value: totalEquity * 1.05 },
    { name: 'Sat', value: totalEquity * 1.03 },
    { name: 'Sun', value: totalEquity },
  ];

  const handleSaveTrade = () => {
    if (!newTrade.asset || !newTrade.entryPrice || !newTrade.quantity) return;

    const entry = parseFloat(newTrade.entryPrice);
    
    // Simulating current price variance for the demo
    const randomVariation = (Math.random() * 0.1) - 0.05; // +/- 5%
    const simulatedCurrent = entry * (1 + randomVariation);

    const trade: Trade = {
      id: Date.now().toString(),
      asset: newTrade.asset.toUpperCase(),
      category: newTrade.category,
      type: newTrade.type,
      entryPrice: entry,
      currentPrice: simulatedCurrent,
      quantity: parseFloat(newTrade.quantity),
      date: new Date().toLocaleDateString(),
      targetPrice: parseFloat(newTrade.targetPrice),
      status: 'OPEN'
    };

    onAddTrade(trade);
    setIsModalOpen(false);
    setNewTrade({ asset: '', category: 'CRYPTO', type: 'LONG', entryPrice: '', quantity: '', targetPrice: '' });
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-white animate-fade-in flex flex-col relative overflow-hidden">
      
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>

      {/* Header */}
      <div className="sticky top-0 z-30 bg-[#0C0C0C]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={onBack} className="group flex items-center gap-2 text-gray-500 hover:text-white transition-colors">
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs uppercase tracking-widest">Back</span>
          </button>
          
          <div className="flex items-center gap-2">
             <CandlestickChart size={20} className="text-[#F2C94C]" />
             <h1 className="font-display font-medium text-lg text-white tracking-widest uppercase">{t('trader.title')}</h1>
          </div>
          
          <button className="relative p-2 text-gray-500 hover:text-[#F2C94C] transition-colors">
             <Bell size={20} />
             <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-[#0C0C0C]"></span>
          </button>
        </div>
      </div>

      <main className="flex-grow max-w-5xl mx-auto w-full px-6 py-8 space-y-8 relative z-10">
        
        {/* Hero Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           {/* Main Equity Card */}
           <div className="lg:col-span-2 glass-card rounded-sm p-6 border border-[#F2C94C]/20 shadow-[0_0_40px_rgba(242,201,76,0.05)] relative overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                 <div>
                    <p className="text-[#F2C94C] text-[10px] uppercase tracking-[0.2em] font-bold mb-1">{t('trader.equity')}</p>
                    <div className="flex items-baseline gap-2">
                       <span className="text-2xl font-light text-gray-400">R$</span>
                       <span className="text-5xl font-display font-bold text-white tracking-tighter">
                          {totalEquity.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                       </span>
                    </div>
                 </div>
                 <div className={`text-right px-4 py-2 rounded-sm bg-black/40 border ${totalPnL >= 0 ? 'border-green-500/20 text-green-500' : 'border-red-500/20 text-red-500'}`}>
                    <p className="text-[10px] uppercase tracking-wider mb-0.5">{t('trader.pnl')}</p>
                    <p className="text-xl font-mono font-bold">
                       {totalPnL >= 0 ? '+' : ''}R$ {Math.abs(totalPnL).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                 </div>
              </div>
              
              {/* Mini Chart Area */}
              <div className="h-32 w-full opacity-90">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                       <defs>
                          <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#F2C94C" stopOpacity={0.3}/>
                             <stop offset="95%" stopColor="#F2C94C" stopOpacity={0}/>
                          </linearGradient>
                       </defs>
                       <Tooltip cursor={false} content={<></>} />
                       <Area type="monotone" dataKey="value" stroke="#F2C94C" strokeWidth={2} fillOpacity={1} fill="url(#colorEquity)" />
                    </AreaChart>
                 </ResponsiveContainer>
              </div>
           </div>

           {/* Stats Panel */}
           <div className="space-y-4">
              <StatCard 
                 icon={<Activity size={18} />} 
                 label={t('trader.winRate')} 
                 value={`${winRate.toFixed(1)}%`} 
                 subValue={`${trades.length} Trades`}
                 color="text-[#F2C94C]"
              />
              <StatCard 
                 icon={<Target size={18} />} 
                 label="Profit Factor" 
                 value="2.4" 
                 subValue="High Performance"
                 color="text-green-500"
              />
              <StatCard 
                 icon={<BarChart2 size={18} />} 
                 label="Best Trade" 
                 value="BTC/USD" 
                 subValue="+ R$ 1.250,00"
                 color="text-blue-400"
              />
           </div>
        </div>

        {/* Controls & Filter */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
           <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto custom-scrollbar">
              <FilterPill label={t('trader.filterAll')} active={filter === 'ALL'} onClick={() => setFilter('ALL')} />
              <FilterPill label="Crypto" active={filter === 'CRYPTO'} onClick={() => setFilter('CRYPTO')} />
              <FilterPill label="Stocks" active={filter === 'STOCK'} onClick={() => setFilter('STOCK')} />
              <FilterPill label="Forex" active={filter === 'FOREX'} onClick={() => setFilter('FOREX')} />
           </div>
           
           <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-48">
                 <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                 <input 
                    type="text" 
                    placeholder="Search asset..." 
                    className="w-full bg-[#1A1A1A] border border-white/5 rounded-sm py-2 pl-9 pr-3 text-xs text-white focus:outline-none focus:border-[#F2C94C]/50 transition-colors"
                 />
              </div>
              <button 
                 onClick={() => setIsModalOpen(true)}
                 className="flex items-center gap-2 bg-[#F2C94C] text-black px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider hover:bg-white hover:shadow-[0_0_15px_rgba(242,201,76,0.4)] transition-all"
              >
                 <Plus size={16} /> <span className="hidden sm:inline">{t('trader.addTrade')}</span>
              </button>
           </div>
        </div>

        {/* Trade List */}
        <div className="space-y-4 pb-20">
           <div className="flex items-center justify-between px-4 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
              <span>{t('trader.asset')} / {t('trader.type')}</span>
              <span className="hidden md:block">{t('trader.entry')} / {t('trader.current')}</span>
              <span>{t('trader.pnl')}</span>
           </div>
           
           {filteredTrades.map((trade) => {
              const pnl = calculatePnL(trade);
              const pnlPercent = calculatePnLPercent(trade);
              const isProfit = pnl >= 0;

              return (
                 <div key={trade.id} className="group glass-card rounded-sm p-4 border border-white/5 hover:border-[#F2C94C]/30 transition-all duration-300 flex items-center justify-between">
                    
                    {/* Asset Info */}
                    <div className="flex items-center gap-4">
                       <div className={`w-10 h-10 rounded-sm flex items-center justify-center border border-white/10 ${trade.type === 'LONG' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                          {trade.type === 'LONG' ? <ArrowUpCircle size={20} /> : <ArrowDownCircle size={20} />}
                       </div>
                       <div>
                          <div className="flex items-center gap-2">
                             <span className="font-display font-bold text-white text-sm">{trade.asset}</span>
                             <span className="text-[9px] px-1.5 py-0.5 rounded-sm bg-white/10 text-gray-400 font-mono">{trade.category}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                             <span className={`text-[10px] font-bold uppercase tracking-wider ${trade.type === 'LONG' ? 'text-green-500' : 'text-red-500'}`}>
                                {trade.type}
                             </span>
                             <span className="text-[10px] text-gray-500 font-mono">{trade.quantity} units</span>
                          </div>
                       </div>
                    </div>

                    {/* Price Info (Hidden on mobile small) */}
                    <div className="hidden md:block text-right">
                       <p className="text-gray-400 text-xs font-mono">Entry: <span className="text-white">{trade.entryPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span></p>
                       <div className="flex items-center justify-end gap-1 text-[10px] text-gray-500 mt-1">
                          <Activity size={10} />
                          <span>Curr: {trade.currentPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                       </div>
                    </div>

                    {/* PnL Info */}
                    <div className="flex items-center gap-6">
                       <div className="text-right">
                          <p className={`font-mono text-sm font-bold ${isProfit ? 'text-[#F2C94C]' : 'text-red-500'}`}>
                             {isProfit ? '+' : ''}{pnl.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </p>
                          <p className={`text-[10px] font-bold ${isProfit ? 'text-green-500' : 'text-red-400'}`}>
                             {isProfit ? '+' : ''}{pnlPercent.toFixed(2)}%
                          </p>
                       </div>
                       
                       <button 
                          onClick={() => onDeleteTrade(trade.id)}
                          className="opacity-0 group-hover:opacity-100 p-2 text-gray-600 hover:text-red-500 transition-all"
                       >
                          <Trash2 size={16} />
                       </button>
                    </div>

                 </div>
              );
           })}
           
           {filteredTrades.length === 0 && (
              <div className="text-center py-20 opacity-30">
                 <CandlestickChart size={48} className="mx-auto mb-4" />
                 <p className="text-sm uppercase tracking-widest">No active trades found</p>
              </div>
           )}
        </div>

      </main>

      {/* Add Trade Modal */}
      {isModalOpen && (
         <>
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]" onClick={() => setIsModalOpen(false)} />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-[#0C0C0C] border border-[#F2C94C]/20 rounded-sm p-8 z-[70] shadow-[0_0_50px_rgba(242,201,76,0.1)]">
               <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                  <h2 className="text-lg font-display font-medium text-white uppercase tracking-widest">{t('trader.addTrade')}</h2>
                  <button onClick={() => setIsModalOpen(false)}><X size={20} className="text-gray-500 hover:text-white" /></button>
               </div>
               
               <div className="space-y-4">
                  
                  {/* Category & Type */}
                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase text-gray-500 font-bold">{t('trader.category')}</label>
                        <select 
                           value={newTrade.category} 
                           onChange={(e) => setNewTrade({...newTrade, category: e.target.value as any})}
                           className="w-full bg-[#1A1A1A] text-white text-xs p-3 rounded-sm border border-white/10 focus:border-[#F2C94C] outline-none"
                        >
                           <option value="CRYPTO">Crypto</option>
                           <option value="STOCK">Stock</option>
                           <option value="FOREX">Forex</option>
                           <option value="ETF">ETF</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase text-gray-500 font-bold">{t('trader.type')}</label>
                        <div className="flex bg-[#1A1A1A] rounded-sm p-1 border border-white/10">
                           <button 
                              onClick={() => setNewTrade({...newTrade, type: 'LONG'})}
                              className={`flex-1 text-[10px] font-bold py-2 rounded-sm transition-colors ${newTrade.type === 'LONG' ? 'bg-green-500/20 text-green-500' : 'text-gray-500'}`}
                           >
                              LONG
                           </button>
                           <button 
                              onClick={() => setNewTrade({...newTrade, type: 'SHORT'})}
                              className={`flex-1 text-[10px] font-bold py-2 rounded-sm transition-colors ${newTrade.type === 'SHORT' ? 'bg-red-500/20 text-red-500' : 'text-gray-500'}`}
                           >
                              SHORT
                           </button>
                        </div>
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] uppercase text-gray-500 font-bold">{t('trader.asset')}</label>
                     <input 
                        type="text" 
                        value={newTrade.asset}
                        onChange={(e) => setNewTrade({...newTrade, asset: e.target.value})}
                        placeholder="Ex: BTC, AAPL, EUR/USD" 
                        className="w-full bg-[#1A1A1A] border border-white/10 p-3 rounded-sm text-sm text-white focus:border-[#F2C94C] outline-none font-display uppercase placeholder-gray-700"
                     />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase text-gray-500 font-bold">{t('trader.entry')}</label>
                        <input 
                           type="number" 
                           value={newTrade.entryPrice}
                           onChange={(e) => setNewTrade({...newTrade, entryPrice: e.target.value})}
                           placeholder="0.00" 
                           className="w-full bg-[#1A1A1A] border border-white/10 p-3 rounded-sm text-sm text-white focus:border-[#F2C94C] outline-none font-mono"
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase text-gray-500 font-bold">{t('trader.qty')}</label>
                        <input 
                           type="number" 
                           value={newTrade.quantity}
                           onChange={(e) => setNewTrade({...newTrade, quantity: e.target.value})}
                           placeholder="0" 
                           className="w-full bg-[#1A1A1A] border border-white/10 p-3 rounded-sm text-sm text-white focus:border-[#F2C94C] outline-none font-mono"
                        />
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] uppercase text-gray-500 font-bold flex items-center gap-2">
                        {t('trader.target')} <span className="text-[9px] text-gray-600 bg-white/5 px-1 rounded">OPTIONAL</span>
                     </label>
                     <div className="relative">
                        <Target size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input 
                           type="number" 
                           value={newTrade.targetPrice}
                           onChange={(e) => setNewTrade({...newTrade, targetPrice: e.target.value})}
                           placeholder="Target Price" 
                           className="w-full bg-[#1A1A1A] border border-white/10 p-3 pl-9 rounded-sm text-sm text-white focus:border-[#F2C94C] outline-none font-mono"
                        />
                     </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-sm bg-[#1A1A1A] border border-white/5 mt-2">
                     <span className="text-[10px] text-gray-400 uppercase tracking-wider flex items-center gap-2"><Bell size={12}/> Price Alert</span>
                     <div className="w-8 h-4 bg-[#F2C94C]/20 rounded-full relative cursor-pointer border border-[#F2C94C]/40">
                        <div className="w-2 h-2 bg-[#F2C94C] rounded-full absolute top-0.5 right-1 shadow-[0_0_5px_#F2C94C]"></div>
                     </div>
                  </div>

                  <button 
                     onClick={handleSaveTrade}
                     className="w-full py-4 mt-4 bg-[#F2C94C] text-black font-display font-bold uppercase tracking-widest text-xs rounded-sm hover:bg-white transition-all shadow-lg"
                  >
                     {t('trader.saveTrade')}
                  </button>

               </div>
            </div>
         </>
      )}

    </div>
  );
};

/* --- Subcomponents --- */

const StatCard: React.FC<{ icon: React.ReactNode, label: string, value: string, subValue: string, color: string }> = ({ icon, label, value, subValue, color }) => (
   <div className="glass-card p-4 rounded-sm border border-white/5 flex items-center gap-4">
      <div className={`w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center ${color}`}>
         {icon}
      </div>
      <div>
         <p className="text-[9px] uppercase tracking-widest text-gray-500 mb-0.5">{label}</p>
         <p className="text-white font-bold text-lg leading-none mb-0.5">{value}</p>
         <p className="text-[9px] text-gray-600 font-mono">{subValue}</p>
      </div>
   </div>
);

const FilterPill: React.FC<{ label: string, active: boolean, onClick: () => void }> = ({ label, active, onClick }) => (
   <button 
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full text-[10px] uppercase font-bold tracking-wider transition-all whitespace-nowrap border ${active ? 'bg-[#F2C94C] text-black border-[#F2C94C]' : 'bg-transparent text-gray-500 border-white/10 hover:border-white/30 hover:text-white'}`}
   >
      {label}
   </button>
);

export default TraderZone;

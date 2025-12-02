import React from 'react';
import { X, Coins, History, TrendingUp, CheckCircle } from './Icons';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { AppUpdate } from '../types';

interface CostDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  updates: AppUpdate[];
}

const CostDrawer: React.FC<CostDrawerProps> = ({ isOpen, onClose, updates }) => {
  const totalCost = updates.reduce((acc, curr) => acc + curr.cost, 0);

  const chartData = updates.map((u, i) => ({
      name: u.version,
      cost: u.cost,
      accumulated: updates.slice(i).reduce((a, b) => a + b.cost, 0) // Reverse cumulative for visuals
  })).reverse();

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/80 backdrop-blur-md z-[60] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div 
        className={`fixed inset-x-0 bottom-0 md:inset-x-auto md:right-0 md:top-0 md:h-full w-full md:w-[500px] bg-[#0C0C0C] z-[70] transform transition-transform duration-500 cubic-bezier(0.2, 0.0, 0, 1.0) shadow-[-20px_0_50px_rgba(0,0,0,0.7)] border-t md:border-l border-[#F2C94C]/20 ${isOpen ? 'translate-y-0 md:translate-x-0' : 'translate-y-full md:translate-y-0 md:translate-x-full'}`}
      >
        {/* Golden Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(242,201,76,0.05),_transparent_70%)] pointer-events-none" />

        <div className="flex flex-col h-full relative z-10 max-h-[90vh] md:max-h-full">
          
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-6 border-b border-white/5 bg-[#0C0C0C]/80 backdrop-blur-md">
            <div className="flex items-center gap-3">
               <div className="p-2 bg-[#F2C94C]/10 rounded-full border border-[#F2C94C]/20">
                  <Coins size={20} className="text-[#F2C94C]" />
               </div>
               <div>
                  <h2 className="text-lg font-display font-medium text-white tracking-wide">Custo Trusty</h2>
                  <p className="text-[10px] text-gray-500 tracking-[0.2em] uppercase">Auditoria de Desenvolvimento</p>
               </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/5 transition-colors group"
            >
              <X size={20} className="text-gray-500 group-hover:text-white" />
            </button>
          </div>

          {/* Content Scrollable */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-8">
            
            {/* Summary Card */}
            <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0C0C0C] border border-[#F2C94C]/30 rounded-sm p-6 relative overflow-hidden shadow-[0_0_30px_rgba(212,175,55,0.05)]">
               <div className="absolute top-0 right-0 p-20 bg-[#F2C94C] rounded-full blur-[80px] opacity-10 pointer-events-none" />
               
               <p className="text-[#F2C94C] text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Investimento Total Acumulado</p>
               <div className="flex items-end gap-2">
                  <span className="text-4xl font-display font-light text-white">R$</span>
                  <span className="text-5xl font-display font-bold text-white tracking-tighter">{totalCost.toFixed(2).replace('.', ',')}</span>
               </div>
               
               <div className="mt-6 flex items-center gap-4 text-xs text-gray-400 font-mono border-t border-white/5 pt-4">
                  <div className="flex items-center gap-2">
                     <History size={14} />
                     <span>{updates.length} Atualizações</span>
                  </div>
                  <div className="w-1 h-1 bg-gray-600 rounded-full" />
                  <div className="flex items-center gap-2">
                     <TrendingUp size={14} className="text-green-500" />
                     <span>Média R$ {(updates.length > 0 ? totalCost / updates.length : 0).toFixed(2)}/upd</span>
                  </div>
               </div>
            </div>

            {/* Visual Graph (Mini) */}
            <div className="h-32 w-full opacity-80">
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                     <defs>
                        <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                           <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                        </linearGradient>
                     </defs>
                     <Tooltip 
                        contentStyle={{ backgroundColor: '#121212', borderColor: '#333' }}
                        itemStyle={{ color: '#D4AF37' }}
                        labelStyle={{ display: 'none' }}
                        formatter={(value: number) => [`R$ ${value.toFixed(2)}`, 'Custo']}
                     />
                     <Area type="monotone" dataKey="accumulated" stroke="#D4AF37" fillOpacity={1} fill="url(#colorCost)" />
                  </AreaChart>
               </ResponsiveContainer>
            </div>

            {/* Updates List */}
            <div>
               <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6 border-b border-white/5 pb-2">Histórico Detalhado</h3>
               <div className="space-y-4">
                  {updates.map((update, index) => (
                     <div key={index} className="group flex items-center justify-between p-4 rounded-sm hover:bg-white/[0.02] border border-transparent hover:border-white/5 transition-all duration-300">
                        <div className="flex items-start gap-4">
                           <div className="mt-1">
                              {index === 0 ? (
                                 <div className="w-2 h-2 rounded-full bg-[#F2C94C] shadow-[0_0_8px_#F2C94C]" />
                              ) : (
                                 <div className="w-2 h-2 rounded-full bg-gray-700" />
                              )}
                           </div>
                           <div>
                              <div className="flex items-center gap-2">
                                 <span className="text-white text-sm font-medium">{update.version}</span>
                                 <span className="text-[10px] text-gray-600 font-mono">{update.date}</span>
                              </div>
                              <p className="text-xs text-gray-500 mt-1">{update.description}</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <span className="block text-[#F2C94C] font-mono text-sm font-bold">+ R$ {update.cost.toFixed(2)}</span>
                           <span className="text-[10px] text-gray-700 uppercase tracking-wider">Investido</span>
                        </div>
                     </div>
                  ))}
               </div>
            </div>

          </div>
          
          {/* Footer of Drawer */}
          <div className="p-6 border-t border-white/5 bg-[#0C0C0C]/90 text-center">
             <p className="text-[10px] text-gray-600 italic">
                * Valores baseados em uso de tokens e processamento de IA.
             </p>
          </div>

        </div>
      </div>
    </>
  );
};

export default CostDrawer;

import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Save, 
  DollarSign, 
  BellRing, 
  CalendarCheck, 
  Loader2,
  Banknote,
  PieChart,
  Clock,
  Briefcase
} from './Icons';
import { SalaryConfig } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface SalaryManagerProps {
  config: SalaryConfig;
  totalInvested: number;
  onSave: (config: SalaryConfig) => void;
  onBack: () => void;
}

const SalaryManager: React.FC<SalaryManagerProps> = ({ config, totalInvested, onSave, onBack }) => {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  
  const [amount, setAmount] = useState(config.amount.toString());
  const [frequency, setFrequency] = useState(config.frequency);
  const [payDay, setPayDay] = useState(config.payDay);
  const [notification, setNotification] = useState(config.notificationEnabled);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      onSave({
        amount: parseFloat(amount) || 0,
        frequency,
        payDay,
        notificationEnabled: notification
      });
      setLoading(false);
      onBack();
    }, 800);
  };

  const currentAmount = parseFloat(amount) || 0;
  const investedPercentage = currentAmount > 0 ? (totalInvested / currentAmount) * 100 : 0;

  // Calendar generation for day selection
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  // Helper to calculate next payment text
  const getNextPaymentDate = () => {
    const today = new Date();
    const currentDay = today.getDate();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    let nextDate = new Date();

    if (frequency === 'MONTHLY') {
      if (currentDay <= payDay) {
        nextDate = new Date(currentYear, currentMonth, payDay);
      } else {
        nextDate = new Date(currentYear, currentMonth + 1, payDay);
      }
    } else if (frequency === 'WEEKLY') {
        // Simplified: assuming payDay represents day of week (1=Mon, 7=Sun)
        // For UI simplicity in this mock, just showing a generic message or calculated date
        nextDate.setDate(today.getDate() + (7 - today.getDay() + 1) % 7); // Next Monday as placeholder
    } else {
        nextDate.setDate(today.getDate() + 15);
    }

    return nextDate.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' });
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] animate-fade-in flex flex-col text-white">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[#0C0C0C]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-3xl mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={onBack} className="group flex items-center gap-2 text-gray-500 hover:text-white transition-colors">
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs uppercase tracking-widest">Back</span>
          </button>
          <h1 className="font-display font-light text-lg text-white tracking-widest uppercase">
             {t('salary.title')}
          </h1>
          <div className="w-10"></div>
        </div>
      </div>

      <main className="flex-grow max-w-2xl mx-auto w-full px-6 py-10 space-y-10">
        
        {/* Main Amount Input */}
        <div className="flex flex-col items-center justify-center space-y-4 py-8 relative">
           {/* Background Glow */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#F2C94C] opacity-5 rounded-full blur-3xl pointer-events-none"></div>

           <label className="text-gray-500 text-xs uppercase tracking-[0.2em] font-medium z-10">{t('salary.amountLabel')}</label>
           
           <div className="relative group w-full max-w-sm z-10">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-3xl font-display font-light text-[#F2C94C] opacity-50">R$</span>
              <input 
                 type="number" 
                 value={amount}
                 onChange={(e) => setAmount(e.target.value)}
                 className="w-full bg-transparent text-center text-6xl font-display font-bold text-white placeholder-gray-800 focus:outline-none focus:text-[#F2C94C] transition-colors border-b border-white/10 focus:border-[#F2C94C] pb-4"
                 placeholder="0.00"
              />
           </div>
           
           {/* Investment Relation Small Text */}
           <div className="flex items-center gap-2 z-10">
              <span className="text-xs text-gray-500 font-urbanist tracking-wide">
                Investido este mês: <span className="text-[#F2C94C] font-semibold">R$ {totalInvested.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </span>
           </div>
        </div>

        {/* Configuration Sections */}
        <div className="space-y-6">
           
           {/* Frequency Selector */}
           <div className="space-y-3">
              <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1">{t('salary.frequency')}</h3>
              <div className="grid grid-cols-3 gap-3">
                 {['WEEKLY', 'BIWEEKLY', 'MONTHLY'].map((freq) => (
                    <button
                       key={freq}
                       onClick={() => setFrequency(freq as any)}
                       className={`py-4 text-[10px] uppercase font-bold tracking-wider rounded-sm border transition-all duration-300 ${frequency === freq ? 'bg-[#F2C94C] text-[#0C0C0C] border-[#F2C94C] shadow-[0_0_20px_rgba(242,201,76,0.15)]' : 'bg-[#121212] text-gray-500 border-white/5 hover:border-white/20 hover:bg-white/5'}`}
                    >
                       {t(`salary.${freq.toLowerCase()}`)}
                    </button>
                 ))}
              </div>
           </div>

           {/* Date Picker */}
           <div className="glass-card p-6 rounded-sm border border-white/5 space-y-4">
              <div className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                    <CalendarCheck size={16} className="text-[#F2C94C]" />
                    <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">{t('salary.payDay')}</span>
                 </div>
                 {frequency === 'MONTHLY' && (
                    <span className="text-[10px] text-gray-500">Dia {payDay} de cada mês</span>
                 )}
              </div>
              
              {frequency === 'MONTHLY' ? (
                 <div className="grid grid-cols-7 gap-2">
                    {days.map((day) => (
                       <button
                          key={day}
                          onClick={() => setPayDay(day)}
                          className={`h-9 w-full flex items-center justify-center text-xs font-medium rounded-sm transition-all duration-200 ${payDay === day ? 'bg-[#F2C94C] text-black shadow-[0_0_10px_#F2C94C]' : 'bg-[#1A1A1A] text-gray-500 hover:text-white hover:bg-white/10'}`}
                       >
                          {day}
                       </button>
                    ))}
                 </div>
              ) : (
                 <div className="flex items-center justify-center p-6 border border-dashed border-white/10 rounded-sm bg-[#1A1A1A]/50">
                    <p className="text-gray-500 text-xs italic">
                       Configuração automática para frequência {t(`salary.${frequency.toLowerCase()}`)}
                    </p>
                 </div>
              )}
           </div>

           {/* Notification Toggle */}
           <div 
              onClick={() => setNotification(!notification)}
              className={`flex items-center justify-between p-5 rounded-sm border cursor-pointer transition-all duration-300 ${notification ? 'bg-[#F2C94C]/5 border-[#F2C94C]/30' : 'bg-white/[0.02] border-white/5 hover:border-white/10'}`}
            >
               <div className="flex items-center gap-3">
                  <BellRing size={16} className={notification ? 'text-[#F2C94C]' : 'text-gray-600'} />
                  <span className={`text-xs font-medium uppercase tracking-wider ${notification ? 'text-[#F2C94C]' : 'text-gray-400'}`}>
                     Ativar notificação de pagamento
                  </span>
               </div>
               <div className={`w-9 h-5 rounded-full p-1 transition-all ${notification ? 'bg-[#F2C94C]' : 'bg-gray-800'}`}>
                  <div className={`w-3 h-3 bg-black rounded-full shadow-sm transform transition-transform ${notification ? 'translate-x-4' : 'translate-x-0'}`} />
               </div>
            </div>

        </div>

        {/* Summary Block (Bloco Resumo) */}
        <div className="border-t border-white/5 pt-8">
           <div className="glass-card bg-gradient-to-br from-[#121212] to-[#080808] border border-white/5 p-6 rounded-sm flex flex-col md:flex-row justify-between gap-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#F2C94C] rounded-full blur-[60px] opacity-5 pointer-events-none"></div>
              
              <div className="space-y-1 z-10">
                 <p className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <Briefcase size={12} /> Salário Configurado
                 </p>
                 <p className="text-xl font-display font-medium text-white">R$ {currentAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
              </div>

              <div className="space-y-1 z-10">
                 <p className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <Clock size={12} /> Próximo Pagamento
                 </p>
                 <p className="text-xl font-display font-medium text-white">{getNextPaymentDate()}</p>
              </div>

              <div className="space-y-1 z-10">
                 <p className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <PieChart size={12} /> Total Investido
                 </p>
                 <p className="text-xl font-display font-medium text-[#F2C94C]">R$ {totalInvested.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
              </div>
           </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-6 z-20">
           <button 
              onClick={handleSave}
              disabled={loading}
              className="w-full py-4 bg-[#F2C94C] text-[#0C0C0C] font-display font-bold uppercase tracking-[0.2em] text-xs rounded-sm hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300 flex items-center justify-center gap-3 shadow-lg"
           >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              {t('salary.save')}
           </button>
        </div>

      </main>
    </div>
  );
};

export default SalaryManager;

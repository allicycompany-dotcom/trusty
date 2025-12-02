
import React, { useState, useEffect } from 'react';
import SettingsDrawer from './components/SettingsDrawer';
import InvestmentsChart from './components/InvestmentsChart';
import EditProfile from './components/EditProfile';
import CostDrawer from './components/CostDrawer';
import FixedExpensesManager from './components/FixedExpensesManager';
import InvestmentsManager from './components/InvestmentsManager';
import SalaryManager from './components/SalaryManager';
import TraderZone from './components/TraderZone';
import { AppView, FixedExpense, InvestmentItem, AppUpdate, SalaryConfig, Trade } from './types';
import { useLanguage } from './contexts/LanguageContext';
import { 
  MoreVertical, 
  Shield, 
  ArrowUpRight, 
  CreditCard,
  Globe,
  Clock,
  Coins,
  Edit2,
  CandlestickChart,
  ArrowUpCircle
} from './components/Icons';

const App: React.FC = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCostDrawerOpen, setIsCostDrawerOpen] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [sessionTime, setSessionTime] = useState(0);
  const { t, language, setLanguage } = useLanguage();

  // --- Dynamic Data State (Lifted Up) ---
  
  // Salary State
  const [salaryConfig, setSalaryConfig] = useState<SalaryConfig>({
    amount: 15000,
    frequency: 'MONTHLY',
    payDay: 5,
    notificationEnabled: true
  });

  // Fixed Expenses State
  const [expenses, setExpenses] = useState<FixedExpense[]>([
    { id: '1', name: 'Residence & Cond.', amount: 2200, icon: 'R' },
    { id: '2', name: 'Energy & Utilities', amount: 450, icon: 'E' },
    { id: '3', name: 'High-Speed Network', amount: 150, icon: 'H' },
    { id: '4', name: 'Supplies (Est.)', amount: 1050, icon: 'S' }
  ]);

  // Investments State
  const [investments, setInvestments] = useState<InvestmentItem[]>([
    { id: '1', name: 'Tesouro Selic', code: 'TS', type: 'Fixed Income', value: 15000, originalValue: 13000, startDate: '2024-01-01' },
    { id: '2', name: 'Real Estate (HGLG)', code: 'RE', type: 'FII', value: 12400, originalValue: 12000, startDate: '2024-02-15' },
    { id: '3', name: 'Equity (VALE3)', code: 'EQ', type: 'Stock', value: 8200, originalValue: 8500, startDate: '2024-03-10' },
    { id: '4', name: 'Crypto (BTC)', code: 'CR', type: 'Crypto', value: 9680, originalValue: 8000, startDate: '2024-04-05' }
  ]);

  // Trades State (Trader Zone)
  const [trades, setTrades] = useState<Trade[]>([
    { id: '1', asset: 'BTC/USD', category: 'CRYPTO', type: 'LONG', entryPrice: 42000, currentPrice: 45000, quantity: 0.1, date: '2024-02-20', status: 'OPEN' },
    { id: '2', asset: 'NVDA', category: 'STOCK', type: 'SHORT', entryPrice: 800, currentPrice: 790, quantity: 10, date: '2024-02-22', status: 'OPEN' },
    { id: '3', asset: 'EUR/USD', category: 'FOREX', type: 'LONG', entryPrice: 1.08, currentPrice: 1.085, quantity: 1000, date: '2024-02-24', status: 'OPEN' }
  ]);

  // Updates Log State - Using 4 digit versioning
  const [updatesLog, setUpdatesLog] = useState<AppUpdate[]>([
    { version: 'v1.0.9.1', date: 'Hoje, 14:30', cost: 1.10, description: 'Correção de Bugs Visuais' },
    { version: 'v1.0.9.0', date: 'Ontem, 09:15', cost: 2.45, description: 'Integração Dark Mode Premium' },
    { version: 'v1.0.8.9', date: '12 Fev, 18:20', cost: 0.85, description: 'Ajuste de Tipografia' },
  ]);

  // Derived Calculations
  const investmentsTotal = investments.reduce((acc, curr) => acc + curr.value, 0);
  
  const expensesTotal = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const expenseUtilization = salaryConfig.amount > 0 ? (expensesTotal / salaryConfig.amount) * 100 : 0; 
  
  const currentVersion = updatesLog.length > 0 ? updatesLog[0].version : 'v1.0.0.0';

  // Handlers
  const handleUpdateAllExpenses = (newExpenses: FixedExpense[]) => setExpenses(newExpenses);

  const handleAddInvestment = (item: InvestmentItem) => setInvestments([...investments, item]);
  const handleDeleteInvestment = (id: string) => setInvestments(investments.filter(i => i.id !== id));

  const handleUpdateSalary = (config: SalaryConfig) => setSalaryConfig(config);

  const handleAddTrade = (trade: Trade) => setTrades([trade, ...trades]);
  const handleDeleteTrade = (id: string) => setTrades(trades.filter(t => t.id !== id));

  const handleSimulateUpdate = () => {
     // Logic: 1.0.9.1 -> 1.0.9.2 ... 1.0.9.9 -> 1.0.10.0
     const versionStr = updatesLog[0].version.replace('v', '');
     const parts = versionStr.split('.').map(Number);
     
     // Increment last digit
     parts[3] += 1;
     
     // Handle carry over
     if (parts[3] > 9) {
        parts[3] = 0;
        parts[2] += 1;
     }
     if (parts[2] > 9) {
        parts[2] = 0;
        parts[1] += 1;
     }
     if (parts[1] > 9) {
        parts[1] = 0;
        parts[0] += 1;
     }

     const newVersion = `v${parts.join('.')}`;
     
     const randomCost = (Math.random() * 2 + 0.1).toFixed(2);
     
     const newUpdate: AppUpdate = {
        version: newVersion,
        date: 'Agora',
        cost: parseFloat(randomCost),
        description: 'Update Simulado do Sistema'
     };
     
     setUpdatesLog([newUpdate, ...updatesLog]);
  };

  // Session Timer Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    
    if (h > 0) {
      return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'pt' : 'en');
  };

  // View Routing
  if (currentView === AppView.EDIT_PROFILE) {
    return <EditProfile onBack={() => setCurrentView(AppView.DASHBOARD)} />;
  }

  if (currentView === AppView.MANAGE_EXPENSES) {
    return (
      <FixedExpensesManager 
        expenses={expenses}
        onUpdateAll={handleUpdateAllExpenses}
        onBack={() => setCurrentView(AppView.DASHBOARD)}
      />
    );
  }

  if (currentView === AppView.MANAGE_INVESTMENTS) {
    return (
      <InvestmentsManager
        investments={investments}
        onAdd={handleAddInvestment}
        onDelete={handleDeleteInvestment}
        onBack={() => setCurrentView(AppView.DASHBOARD)}
      />
    );
  }

  if (currentView === AppView.MANAGE_SALARY) {
    return (
      <SalaryManager 
        config={salaryConfig}
        totalInvested={investmentsTotal}
        onSave={handleUpdateSalary}
        onBack={() => setCurrentView(AppView.DASHBOARD)}
      />
    );
  }

  if (currentView === AppView.TRADER_ZONE) {
    return (
       <TraderZone 
         trades={trades}
         onAddTrade={handleAddTrade}
         onDeleteTrade={handleDeleteTrade}
         onBack={() => setCurrentView(AppView.DASHBOARD)}
       />
    );
  }

  return (
    <div className="min-h-screen bg-obsidian text-silver font-sans selection:bg-gold-500 selection:text-black flex flex-col">
      
      {/* Navbar Premium */}
      <nav className="sticky top-0 z-30 bg-obsidian/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo Typographic */}
            <div className="flex items-center gap-3 group cursor-pointer" onClick={() => handleNavigate(AppView.DASHBOARD)}>
              <div className="relative">
                <div className="absolute inset-0 bg-gold-500 blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                <div className="relative border border-gold-500/30 p-2 rounded-sm bg-obsidian">
                   <Shield size={18} className="text-gold-500" strokeWidth={1.5} />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-semibold text-lg tracking-widest text-white leading-none">TRUSTY HOUSE</span>
                <span className="font-display font-light text-[10px] tracking-[0.3em] text-gold-500 leading-none mt-1">PREMIUM MANAGEMENT</span>
              </div>
            </div>
            
            {/* Context Menu Button */}
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 rounded-full hover:bg-white/5 text-gray-500 hover:text-gold-500 transition-all duration-300 transform hover:scale-105 focus:outline-none"
              aria-label="Opções"
            >
              <MoreVertical size={24} strokeWidth={1} />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow max-w-4xl mx-auto w-full px-6 py-10 space-y-12">
        
        {/* Section 1: Hero / Saldo */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 animate-fade-in-up">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-display font-light text-white tracking-tight">
              {t('dashboard.greeting')}, <span className="font-medium bg-clip-text text-transparent bg-gold-gradient">Trusty Member.</span>
            </h1>
            <p className="text-gray-500 font-urbanist text-sm tracking-wide border-l-2 border-gold-500 pl-3">
              {t('dashboard.overview')}
            </p>
          </div>

          {/* Saldo Card (Modified to show Salary and Total Invested) */}
          <div className="glass-card rounded-sm p-6 min-w-[280px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
            
            {/* Top Part: Monthly Income (Salary) */}
            <div className="flex justify-between items-start mb-1">
               <span className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">{t('salary.title')}</span>
               <button onClick={() => setCurrentView(AppView.MANAGE_SALARY)} className="text-gray-600 hover:text-gold-500 transition-colors">
                  <Edit2 size={14} />
               </button>
            </div>
            <div className="flex items-baseline gap-2 mb-4">
               <span className="text-lg font-display font-light text-gray-300">R$</span>
               <span className="text-2xl font-display font-medium text-white tracking-tight">
                 {salaryConfig.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
               </span>
            </div>

            {/* Divider */}
            <div className="w-full h-[1px] bg-white/5 mb-4"></div>

            {/* Bottom Part: Total Invested (Gold Highlight) */}
            <div className="flex justify-between items-start mb-1">
               <span className="text-[10px] text-gold-500 font-bold uppercase tracking-[0.2em]">{t('dashboard.investedCapital')}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-display font-light text-gold-500/80">R$</span>
              <span className="text-3xl font-display font-bold text-gold-500 tracking-tighter">
                {investmentsTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </header>

        {/* Section 2: Fixed Expenses (Dark Glass) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <h2 className="text-sm font-display font-medium text-gray-300 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1 h-4 bg-gray-700"></span>
              {t('dashboard.fixedLiabilities')}
            </h2>
            <button 
              onClick={() => setCurrentView(AppView.MANAGE_EXPENSES)}
              className="text-[10px] text-gold-500 hover:text-white uppercase tracking-widest transition-colors border border-gold-500/20 px-3 py-1 rounded-sm hover:bg-gold-500/10"
            >
              {t('dashboard.details')}
            </button>
          </div>
          
          <div className="bg-graphite border border-white/5 rounded-sm p-8 relative overflow-hidden shadow-2xl">
            <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
               <CreditCard size={200} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
              <div className="space-y-6">
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">{t('dashboard.committedMonthly')}</p>
                  <p className="text-4xl font-display font-light text-white">
                    R$ {Math.floor(expensesTotal).toLocaleString('pt-BR')}
                    <span className="text-gray-600 text-xl">,{(expensesTotal % 1).toFixed(2).split('.')[1]}</span>
                  </p>
                  
                  {/* Custom Gold Progress Bar */}
                  <div className="mt-6 relative">
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1 font-mono">
                      <span>{t('dashboard.utilization')}</span>
                      <span>{expenseUtilization.toFixed(0)}% of Income</span>
                    </div>
                    <div className="w-full bg-black h-1 rounded-full overflow-hidden">
                      <div className="bg-gold-500 h-full shadow-[0_0_10px_#D4AF37]" style={{ width: `${Math.min(expenseUtilization, 100)}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-1">
                {expenses.slice(0, 4).map((exp) => (
                   <ExpenseRow 
                      key={exp.id} 
                      icon={<div className="text-xs font-serif">{exp.icon || exp.name.charAt(0)}</div>} 
                      category={exp.name} 
                      amount={`R$ ${exp.amount.toLocaleString('pt-BR')}`} 
                   />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Investments (High Value) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <h2 className="text-sm font-display font-medium text-gray-300 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1 h-4 bg-gold-500"></span>
              {t('dashboard.assetsPortfolio')}
            </h2>
            <button 
              onClick={() => setCurrentView(AppView.MANAGE_INVESTMENTS)}
              className="px-3 py-1 bg-gold-500/10 border border-gold-500/20 text-gold-500 rounded-sm text-[10px] uppercase font-bold tracking-wider hover:bg-gold-500 hover:text-black transition-colors"
            >
              {t('dashboard.details')}
            </button>
          </div>

          <div className="bg-graphite border border-white/5 rounded-sm shadow-2xl overflow-hidden">
             {/* Header of Card */}
             <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
                <div>
                   <p className="text-gold-500 text-[10px] uppercase tracking-[0.2em] font-bold">{t('dashboard.investedCapital')}</p>
                   <p className="text-3xl font-display font-medium text-white mt-1">
                      R$ {investmentsTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                   </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">{t('dashboard.totalYield')}</p>
                  <p className="text-gold-400 font-medium text-sm">+ R$ 8.540 (Est.)</p>
                </div>
             </div>
             
             {/* Chart Area */}
             <div className="py-6 pr-4">
                <InvestmentsChart />
             </div>

             {/* Investment List */}
             <div className="px-6 pb-8 pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {investments.slice(0, 4).map(inv => {
                  const profit = inv.value - inv.originalValue;
                  const roi = inv.originalValue > 0 ? (profit / inv.originalValue) * 100 : 0;
                  return (
                    <InvestmentCard 
                      key={inv.id}
                      name={inv.name}
                      value={`R$ ${inv.value.toLocaleString('pt-BR')}`}
                      yieldVal={`${roi >= 0 ? '+' : ''}${roi.toFixed(1)}%`}
                      code={inv.code}
                      isNegative={roi < 0}
                    />
                  );
                })}
             </div>
          </div>
        </section>

        {/* Section 4: TRADER ZONE ENTRY CARD (New) */}
        <section className="animate-fade-in">
           <div 
             onClick={() => setCurrentView(AppView.TRADER_ZONE)}
             className="group relative cursor-pointer overflow-hidden rounded-sm border border-[#F2C94C]/20 bg-gradient-to-r from-[#0C0C0C] to-[#121212] p-8 transition-all duration-300 hover:border-[#F2C94C]/50 hover:shadow-[0_0_30px_rgba(242,201,76,0.1)]"
           >
              {/* Animated Background */}
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#F2C94C] opacity-5 blur-[50px] transition-all group-hover:opacity-10 group-hover:blur-[60px]"></div>

              <div className="relative z-10 flex items-center justify-between">
                 <div className="flex items-center gap-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-sm bg-[#1A1A1A] border border-white/5 text-[#F2C94C] shadow-lg group-hover:scale-110 transition-transform">
                       <CandlestickChart size={32} />
                    </div>
                    <div>
                       <h3 className="font-display text-xl font-medium text-white tracking-widest uppercase mb-1">{t('dashboard.traderAccess')}</h3>
                       <p className="text-xs text-gray-500 font-urbanist">{t('dashboard.traderDesc')}</p>
                    </div>
                 </div>
                 <div className="rounded-full border border-white/10 bg-white/5 p-3 text-gray-400 transition-colors group-hover:bg-[#F2C94C] group-hover:text-black">
                    <ArrowUpRight size={24} />
                 </div>
              </div>
           </div>
        </section>

      </main>

      {/* Footer Minimalista */}
      <footer className="mt-20 border-t border-white/5 bg-obsidian py-12 px-6">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-10">
          
          {/* Featured Cost Button */}
          <button 
             onClick={() => setIsCostDrawerOpen(true)}
             className="relative group flex items-center gap-3 px-8 py-4 bg-[#0C0C0C] border border-[#F2C94C]/30 rounded-sm hover:border-[#F2C94C] hover:shadow-[0_0_25px_rgba(242,201,76,0.15)] transition-all duration-300"
          >
             <div className="absolute inset-0 bg-[#F2C94C] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
             <Coins size={18} className="text-[#F2C94C] group-hover:scale-110 transition-transform duration-300" />
             <div className="flex flex-col items-start">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest leading-none mb-1 group-hover:text-[#F2C94C] transition-colors">Auditoria</span>
                <span className="font-display font-medium text-white text-sm tracking-wide group-hover:tracking-wider transition-all">Custo Trusty</span>
             </div>
          </button>

          <div className="w-10 h-[1px] bg-gold-500/10"></div>

          {/* Links Clean */}
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            <FooterLink text={t('footer.terms')} />
            <FooterLink text={t('footer.privacy')} />
            <FooterLink text={t('footer.support')} />
            <FooterLink text={t('footer.about')} />
          </div>

          {/* Controls: Language & Timer */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            
            {/* Language Selector */}
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 group py-2 px-4 rounded-sm border border-white/5 hover:border-gold-500/30 hover:bg-white/5 transition-all duration-300"
            >
              <Globe size={14} className="text-gray-500 group-hover:text-gold-500 transition-colors" />
              <span className="text-[10px] text-gray-400 group-hover:text-white uppercase tracking-widest font-medium transition-colors">
                {language === 'en' ? 'English' : 'Português'}
              </span>
            </button>

            {/* Session Timer */}
            <div className="flex items-center gap-3 py-2 px-4 rounded-sm border border-white/5 bg-black/40">
               <Clock size={14} className="text-gold-500" strokeWidth={2} />
               <span className="text-[10px] font-mono text-gray-400 tracking-widest">
                  {formatTime(sessionTime)}
               </span>
            </div>

          </div>

          {/* Bottom Info */}
          <div className="flex flex-col items-center gap-2 text-center mt-4">
            <div className="text-[10px] text-gray-600 uppercase tracking-widest">
              {t('footer.technology')} <span className="text-gold-500">Google AI Studio</span>
            </div>
            <p className="text-[10px] text-gray-700 font-mono">
              © 2025 TRUSTY HOUSE ON. {t('footer.rights')}.
            </p>
            {/* Version Display */}
            <p className="text-[9px] text-gray-800 font-mono mt-2 opacity-50 tracking-widest">
               {currentVersion}
            </p>
          </div>
        </div>
      </footer>

      {/* Drawers */}
      <SettingsDrawer 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        onNavigate={handleNavigate}
        onSimulateUpdate={handleSimulateUpdate}
        currentVersion={currentVersion}
      />
      
      <CostDrawer 
        isOpen={isCostDrawerOpen}
        onClose={() => setIsCostDrawerOpen(false)}
        updates={updatesLog}
      />
    </div>
  );
};

// Helper Components - Re-styled for Luxury

const ExpenseRow: React.FC<{ icon: React.ReactNode, category: string, amount: string }> = ({ icon, category, amount }) => (
  <div className="flex items-center justify-between py-3 px-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors group">
    <div className="flex items-center gap-4">
      <div className="w-8 h-8 rounded-sm bg-obsidian border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-gold-500 group-hover:border-gold-500/30 transition-all">
        {icon}
      </div>
      <span className="text-gray-400 text-sm font-urbanist tracking-wide group-hover:text-gray-200 transition-colors">{category}</span>
    </div>
    <span className="text-white font-mono text-sm tracking-tight">{amount}</span>
  </div>
);

const InvestmentCard: React.FC<{ name: string, value: string, yieldVal: string, code: string, isNegative?: boolean }> = ({ name, value, yieldVal, code, isNegative }) => (
  <div className="bg-obsidian p-4 rounded-sm border border-white/5 flex justify-between items-center group hover:border-gold-500/20 transition-all duration-500">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-graphite flex items-center justify-center border border-white/5 text-xs text-gray-500 font-serif font-bold group-hover:text-gold-500 transition-colors">
        {code}
      </div>
      <div>
        <p className="text-gray-200 text-sm font-medium tracking-wide group-hover:text-white truncate max-w-[120px]">{name}</p>
        <p className="text-xs text-gray-600 font-mono mt-0.5">{value}</p>
      </div>
    </div>
    <div className={`text-xs font-bold px-2 py-1 rounded-sm border ${isNegative ? 'border-red-900/30 text-red-700' : 'border-gold-500/20 text-gold-500'}`}>
      {yieldVal}
    </div>
  </div>
);

const FooterLink: React.FC<{ text: string }> = ({ text }) => (
  <button 
    className="text-xs text-gray-500 hover:text-gold-500 uppercase tracking-widest transition-all duration-300"
  >
    {text}
  </button>
);

export default App;

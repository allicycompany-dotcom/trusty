import React, { useState } from 'react';
import SettingsDrawer from './components/SettingsDrawer';
import InvestmentsChart from './components/InvestmentsChart';
import EditProfile from './components/EditProfile';
import { AppView } from './types';
import { useLanguage } from './contexts/LanguageContext';
import { 
  MoreVertical, 
  Shield, 
  ArrowUpRight, 
  CreditCard,
  Globe
} from './components/Icons';

const App: React.FC = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const { t, language, setLanguage } = useLanguage();

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'pt' : 'en');
  };

  if (currentView === AppView.EDIT_PROFILE) {
    return <EditProfile onBack={() => setCurrentView(AppView.DASHBOARD)} />;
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

          {/* Saldo Card (Minimalist Luxury) */}
          <div className="glass-card rounded-sm p-6 min-w-[240px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gold-500/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
            
            <span className="text-[10px] text-gold-500 font-bold uppercase tracking-[0.2em] mb-2 block">{t('dashboard.netWorth')}</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-display font-light text-white">R$</span>
              <span className="text-4xl font-display font-bold text-white tracking-tighter">12.450,00</span>
            </div>
            <div className="flex items-center gap-2 mt-4 text-gold-400 text-xs font-medium border-t border-white/5 pt-3">
              <div className="p-1 bg-gold-500/10 rounded-full">
                 <ArrowUpRight size={10} />
              </div>
              <span className="tracking-wide uppercase">+2.4% {t('dashboard.thisMonth')}</span>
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
            <button className="text-[10px] text-gold-500 hover:text-white uppercase tracking-widest transition-colors border border-gold-500/20 px-3 py-1 rounded-sm hover:bg-gold-500/10">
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
                  <p className="text-4xl font-display font-light text-white">R$ 3.850<span className="text-gray-600 text-xl">,00</span></p>
                  
                  {/* Custom Gold Progress Bar */}
                  <div className="mt-6 relative">
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1 font-mono">
                      <span>{t('dashboard.utilization')}</span>
                      <span>75%</span>
                    </div>
                    <div className="w-full bg-black h-1 rounded-full overflow-hidden">
                      <div className="bg-gold-500 h-full shadow-[0_0_10px_#D4AF37]" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-1">
                <ExpenseRow icon={<div className="text-xs font-serif">A</div>} category={language === 'pt' ? "Residência & Cond." : "Residence & Cond."} amount="R$ 2.200" />
                <ExpenseRow icon={<div className="text-xs font-serif">E</div>} category={language === 'pt' ? "Energia & Utilidades" : "Energy & Utilities"} amount="R$ 450" />
                <ExpenseRow icon={<div className="text-xs font-serif">I</div>} category={language === 'pt' ? "Internet Fibra" : "High-Speed Network"} amount="R$ 150" />
                <ExpenseRow icon={<div className="text-xs font-serif">S</div>} category={language === 'pt' ? "Suprimentos (Est.)" : "Supplies (Est.)"} amount="R$ 1.050" />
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
            <span className="px-3 py-1 bg-gold-500/10 border border-gold-500/20 text-gold-500 rounded-sm text-[10px] uppercase font-bold tracking-wider">
              {t('dashboard.highPerformance')}
            </span>
          </div>

          <div className="bg-graphite border border-white/5 rounded-sm shadow-2xl overflow-hidden">
             {/* Header of Card */}
             <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
                <div>
                   <p className="text-gold-500 text-[10px] uppercase tracking-[0.2em] font-bold">{t('dashboard.investedCapital')}</p>
                   <p className="text-3xl font-display font-medium text-white mt-1">R$ 45.280,00</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">{t('dashboard.totalYield')}</p>
                  <p className="text-gold-400 font-medium text-sm">+ R$ 8.540 (23%)</p>
                </div>
             </div>
             
             {/* Chart Area */}
             <div className="py-6 pr-4">
                <InvestmentsChart />
             </div>

             {/* Investment List */}
             <div className="px-6 pb-8 pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InvestmentCard 
                   name={language === 'pt' ? "Tesouro Selic" : "Treasury Selic"}
                   value="R$ 15.000" 
                   yieldVal="+0.9%" 
                   code="TS"
                />
                <InvestmentCard 
                   name={language === 'pt' ? "Fundos Imob. (HGLG)" : "Real Estate (HGLG)"}
                   value="R$ 12.400" 
                   yieldVal="+1.2%" 
                   code="RE"
                />
                <InvestmentCard 
                   name={language === 'pt' ? "Ações (VALE3)" : "Equity (VALE3)"}
                   value="R$ 8.200" 
                   yieldVal="-2.4%" 
                   isNegative
                   code="EQ"
                />
                <InvestmentCard 
                   name={language === 'pt' ? "Cripto (BTC)" : "Crypto (BTC)"}
                   value="R$ 9.680" 
                   yieldVal="+5.8%" 
                   code="CR"
                />
             </div>
          </div>
        </section>

      </main>

      {/* Footer Minimalista */}
      <footer className="mt-20 border-t border-white/5 bg-obsidian py-12 px-6">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-10">
          
          {/* Logo Footer */}
          <h2 className="font-display font-bold text-2xl text-white tracking-widest opacity-20">TRUSTY HOUSE ON</h2>

          {/* Links Clean */}
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            <FooterLink text={t('footer.terms')} />
            <FooterLink text={t('footer.privacy')} />
            <FooterLink text={t('footer.support')} />
            <FooterLink text={t('footer.about')} />
          </div>

          <div className="w-10 h-[1px] bg-gold-500/30"></div>

          {/* Language Selector in Footer */}
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-2 group py-2 px-4 rounded-sm border border-white/5 hover:border-gold-500/30 hover:bg-white/5 transition-all duration-300"
          >
            <Globe size={14} className="text-gray-500 group-hover:text-gold-500 transition-colors" />
            <span className="text-[10px] text-gray-400 group-hover:text-white uppercase tracking-widest font-medium transition-colors">
              {language === 'en' ? 'English' : 'Português'}
            </span>
          </button>

          {/* Bottom Info */}
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="text-[10px] text-gray-600 uppercase tracking-widest">
              {t('footer.technology')} <span className="text-gold-500">Google AI Studio</span>
            </div>
            <p className="text-[10px] text-gray-700 font-mono">
              © 2025 TRUSTY HOUSE ON. {t('footer.rights')}.
            </p>
          </div>
        </div>
      </footer>

      {/* Settings Sidebar */}
      <SettingsDrawer 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        onNavigate={handleNavigate}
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
        <p className="text-gray-200 text-sm font-medium tracking-wide group-hover:text-white">{name}</p>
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
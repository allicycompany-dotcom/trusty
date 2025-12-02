import React, { useState } from 'react';
import { TabOption, AppView } from '../types';
import { 
  X, 
  User, 
  Bell, 
  Shield, 
  Settings, 
  Moon, 
  DollarSign, 
  Cloud, 
  ChevronRight, 
  RefreshCw,
  Lock
} from './Icons';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: AppView) => void;
  onSimulateUpdate: () => void;
  currentVersion: string;
}

const SettingsDrawer: React.FC<SettingsDrawerProps> = ({ isOpen, onClose, onNavigate, onSimulateUpdate, currentVersion }) => {
  const [activeTab, setActiveTab] = useState<TabOption>(TabOption.GENERAL);

  const handleNavigation = (view: AppView) => {
    onNavigate(view);
    onClose();
  };

  return (
    <>
      {/* Backdrop with Blur */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-all duration-700 ease-in-out ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer Panel - Matte Black & Gold */}
      <div 
        className={`fixed top-0 right-0 h-full w-full md:w-[480px] bg-[#0C0C0C] z-50 transform transition-transform duration-500 cubic-bezier(0.2, 0.0, 0, 1.0) shadow-[-20px_0_50px_rgba(0,0,0,0.5)] border-l border-white/5 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Subtle Background Radial Gradient for Depth */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(242,201,76,0.03),_transparent_70%)] pointer-events-none" />

        <div className="flex flex-col h-full relative z-10">
          
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-8 border-b border-white/5 bg-[#0C0C0C]/50 backdrop-blur-md">
            <div>
               <h2 className="text-xl font-display font-medium text-white tracking-widest uppercase">Settings</h2>
               <p className="text-[10px] text-gray-500 tracking-[0.2em] mt-1 uppercase">Control Center</p>
            </div>
            <button 
              onClick={onClose}
              className="group p-2 rounded-full hover:bg-white/5 transition-all duration-300"
            >
              <X size={20} className="text-gray-500 group-hover:text-[#F2C94C] transition-colors" strokeWidth={1.5} />
            </button>
          </div>

          {/* Main Layout: Sidebar + Content */}
          <div className="flex flex-1 overflow-hidden">
            
            {/* Sidebar Navigation */}
            <div className="w-20 flex flex-col items-center py-10 gap-10 border-r border-white/5 bg-[#0C0C0C]">
              <TabButton 
                icon={<Settings size={20} strokeWidth={1.5} />} 
                label="General" 
                isActive={activeTab === TabOption.GENERAL} 
                onClick={() => setActiveTab(TabOption.GENERAL)} 
              />
              <TabButton 
                icon={<User size={20} strokeWidth={1.5} />} 
                label="Profile" 
                isActive={activeTab === TabOption.PROFILE} 
                onClick={() => setActiveTab(TabOption.PROFILE)} 
              />
              <TabButton 
                icon={<Bell size={20} strokeWidth={1.5} />} 
                label="Alerts" 
                isActive={activeTab === TabOption.NOTIFICATIONS} 
                onClick={() => setActiveTab(TabOption.NOTIFICATIONS)} 
              />
              <TabButton 
                icon={<Shield size={20} strokeWidth={1.5} />} 
                label="Security" 
                isActive={activeTab === TabOption.SECURITY} 
                onClick={() => setActiveTab(TabOption.SECURITY)} 
              />
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#0C0C0C]">
              <div className="p-8 pb-20">
                 <ContentRenderer 
                   tab={activeTab} 
                   onNavigate={handleNavigation} 
                   onSimulateUpdate={onSimulateUpdate} 
                   currentVersion={currentVersion}
                 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

/* --- Sidebar Button Component --- */
const TabButton: React.FC<{ icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void }> = ({ icon, label, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className="relative group flex flex-col items-center gap-3 w-full"
  >
    <div className={`
      relative p-3 rounded-xl transition-all duration-500 ease-out
      ${isActive 
        ? 'text-[#F2C94C] bg-[#F2C94C]/10 shadow-[0_0_15px_rgba(242,201,76,0.1)]' 
        : 'text-gray-600 hover:text-gray-300'
      }
    `}>
      {icon}
    </div>
    
    <span className={`
      text-[9px] uppercase tracking-widest font-medium transition-colors duration-300
      ${isActive ? 'text-[#F2C94C]' : 'text-gray-600 group-hover:text-gray-400'}
    `}>
      {label}
    </span>

    {/* Active Indicator Bar */}
    {isActive && (
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[2px] h-8 bg-[#F2C94C] shadow-[0_0_10px_#F2C94C] rounded-l-full" />
    )}
  </button>
);

/* --- Content Renderer --- */
const ContentRenderer: React.FC<{ 
  tab: TabOption, 
  onNavigate: (view: AppView) => void, 
  onSimulateUpdate: () => void,
  currentVersion: string
}> = ({ tab, onNavigate, onSimulateUpdate, currentVersion }) => {
  switch (tab) {
    case TabOption.GENERAL:
      return (
        <div className="space-y-8 animate-fade-in">
          {/* Section Header */}
          <div className="mb-8">
            <h3 className="text-2xl font-display font-medium text-white mb-2">General Preferences</h3>
            <p className="text-gray-500 text-xs font-urbanist tracking-wide">Customize your visual and functional experience.</p>
          </div>

          {/* Settings Grid */}
          <div className="space-y-4">
            
            {/* Dark Luxury Mode */}
            <PremiumSettingCard 
              icon={<Moon size={18} />}
              title="Dark Luxury Mode"
              description="Always active"
            >
               <PremiumToggle enabled={true} locked />
            </PremiumSettingCard>

            {/* Currency Selector */}
            <PremiumSettingCard 
              icon={<DollarSign size={18} />}
              title="Primary Currency"
              description="Display values in BRL"
            >
               <div className="flex items-center gap-2 cursor-pointer group">
                  <span className="text-sm font-mono text-gray-300 group-hover:text-[#F2C94C] transition-colors">BRL (R$)</span>
                  <ChevronRight size={14} className="text-gray-600 group-hover:text-[#F2C94C] transition-colors" />
               </div>
            </PremiumSettingCard>

            {/* Cloud Sync */}
            <PremiumSettingCard 
              icon={<Cloud size={18} />}
              title="Cloud Sync"
              description="Encrypted Backup"
            >
               <PremiumToggle enabled={true} />
            </PremiumSettingCard>

             {/* Auto Update */}
             <PremiumSettingCard 
              icon={<RefreshCw size={18} />}
              title="Auto-Updates"
              description={`Version: ${currentVersion}`}
            >
               <div onClick={onSimulateUpdate}>
                  <PremiumToggle enabled={false} />
               </div>
            </PremiumSettingCard>

          </div>
          
          {/* Info Footer */}
          <div className="mt-12 p-4 rounded-sm bg-[#F2C94C]/5 border border-[#F2C94C]/10 flex items-start gap-3">
             <InfoIcon />
             <div>
                <p className="text-[#F2C94C] text-xs font-bold uppercase tracking-widest mb-1">Premium Status</p>
                <p className="text-gray-500 text-[10px] leading-relaxed">Your preferences are synced across all your trusted devices via our encrypted neural cloud.</p>
             </div>
          </div>
        </div>
      );
    
    case TabOption.PROFILE:
      return (
        <div className="space-y-8 animate-fade-in">
          <div className="flex flex-col items-center gap-6 mb-12">
            <div className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-[#F2C94C] rounded-full blur opacity-20 group-hover:opacity-40 transition-duration-500" />
              <div className="relative w-24 h-24 rounded-full border border-[#F2C94C]/50 p-1">
                <div className="w-full h-full rounded-full bg-[#1A1A1A] flex items-center justify-center">
                   <span className="font-display text-2xl text-[#F2C94C]">TH</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <h3 className="font-display font-medium text-white text-xl tracking-wide">Trusty Member</h3>
              <div className="inline-flex items-center gap-2 mt-2 px-3 py-1 bg-[#F2C94C]/10 rounded-full border border-[#F2C94C]/20">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F2C94C] shadow-[0_0_5px_#F2C94C]" />
                <span className="text-[10px] text-[#F2C94C] tracking-widest uppercase font-bold">Black Tier</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
             <PremiumButton onClick={() => onNavigate(AppView.EDIT_PROFILE)}>
                Edit Profile Details
             </PremiumButton>
             <PremiumButton secondary>
                Change Master Password
             </PremiumButton>
          </div>
        </div>
      );
    
    // Placeholder for other tabs to keep code concise but functional
    default:
      return (
        <div className="flex flex-col items-center justify-center h-64 text-gray-600 space-y-4 animate-fade-in">
           <Lock size={32} strokeWidth={1} className="opacity-20" />
           <p className="text-xs uppercase tracking-widest">Restricted Access</p>
        </div>
      );
  }
};

/* --- UI Components --- */

const PremiumSettingCard: React.FC<{ 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  children: React.ReactNode 
}> = ({ icon, title, description, children }) => (
  <div className="group flex items-center justify-between p-5 rounded-sm bg-white/[0.02] border border-white/5 hover:border-[#F2C94C]/30 hover:bg-white/[0.04] transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(0,0,0,0.4)]">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-black border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-[#F2C94C] group-hover:border-[#F2C94C]/30 transition-all duration-300">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors tracking-wide">{title}</p>
        <p className="text-[10px] text-gray-600 font-urbanist uppercase tracking-wider mt-0.5 group-hover:text-gray-500">{description}</p>
      </div>
    </div>
    <div>
      {children}
    </div>
  </div>
);

const PremiumToggle: React.FC<{ enabled: boolean; locked?: boolean }> = ({ enabled, locked }) => (
  <div className={`w-12 h-6 rounded-full p-1 transition-all duration-500 relative ${enabled ? 'bg-[#F2C94C]/20 border border-[#F2C94C]/50' : 'bg-white/5 border border-white/10'} ${locked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
    <div className={`w-3.5 h-3.5 rounded-full shadow-sm transform transition-transform duration-500 ease-out absolute top-1 ${enabled ? 'translate-x-6 bg-[#F2C94C] shadow-[0_0_8px_#F2C94C]' : 'translate-x-0 bg-gray-500'}`} />
  </div>
);

const PremiumButton: React.FC<{ children: React.ReactNode, onClick?: () => void, secondary?: boolean }> = ({ children, onClick, secondary }) => (
  <button 
    onClick={onClick}
    className={`
      w-full py-4 px-6 rounded-sm text-xs font-display font-medium uppercase tracking-[0.2em] transition-all duration-300
      ${secondary 
        ? 'border border-white/10 text-gray-400 hover:text-white hover:border-white/30 bg-transparent' 
        : 'bg-[#F2C94C] text-[#0C0C0C] hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]'
      }
    `}
  >
    {children}
  </button>
);

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F2C94C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

export default SettingsDrawer;
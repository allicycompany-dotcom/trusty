import React, { useState } from 'react';
import { TabOption, AppView } from '../types';
import { X, User, Bell, Shield, Settings } from './Icons';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: AppView) => void;
}

const SettingsDrawer: React.FC<SettingsDrawerProps> = ({ isOpen, onClose, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<TabOption>(TabOption.GENERAL);

  const handleNavigation = (view: AppView) => {
    onNavigate(view);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-40 transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-80 bg-graphite border-l border-white/5 shadow-2xl shadow-gold-500/5 z-50 transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-white/5">
            <h2 className="text-lg font-display font-light text-white tracking-widest uppercase">Settings</h2>
            <button 
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/5 text-gray-500 hover:text-white transition-colors"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* Sidebar Tabs */}
          <div className="flex flex-1 overflow-hidden">
            <div className="w-20 bg-obsidian flex flex-col items-center py-8 gap-8 border-r border-white/5">
              <TabButton 
                icon={<Settings size={22} strokeWidth={1.5} />} 
                label="General" 
                isActive={activeTab === TabOption.GENERAL} 
                onClick={() => setActiveTab(TabOption.GENERAL)} 
              />
              <TabButton 
                icon={<User size={22} strokeWidth={1.5} />} 
                label="Profile" 
                isActive={activeTab === TabOption.PROFILE} 
                onClick={() => setActiveTab(TabOption.PROFILE)} 
              />
              <TabButton 
                icon={<Bell size={22} strokeWidth={1.5} />} 
                label="Alerts" 
                isActive={activeTab === TabOption.NOTIFICATIONS} 
                onClick={() => setActiveTab(TabOption.NOTIFICATIONS)} 
              />
              <TabButton 
                icon={<Shield size={22} strokeWidth={1.5} />} 
                label="Secure" 
                isActive={activeTab === TabOption.SECURITY} 
                onClick={() => setActiveTab(TabOption.SECURITY)} 
              />
            </div>

            {/* Content Area */}
            <div className="flex-1 p-8 overflow-y-auto">
              <ContentRenderer tab={activeTab} onNavigate={handleNavigation} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

interface TabButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ icon, label, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-2 p-2 rounded-none transition-all duration-300 relative group ${
      isActive ? 'text-gold-500' : 'text-gray-600 hover:text-gray-300'
    }`}
  >
    {icon}
    <span className="text-[9px] uppercase tracking-widest font-medium">{label}</span>
    {isActive && (
      <div className="absolute right-[-1px] top-1/2 -translate-y-1/2 w-[2px] h-8 bg-gold-500 shadow-[0_0_10px_#D4AF37]" />
    )}
  </button>
);

const ContentRenderer: React.FC<{ tab: TabOption, onNavigate: (view: AppView) => void }> = ({ tab, onNavigate }) => {
  switch (tab) {
    case TabOption.GENERAL:
      return (
        <div className="space-y-8 animate-fade-in">
          <h3 className="text-xl font-display font-light text-white">General Prefs</h3>
          <div className="space-y-6">
            <SettingToggle label="Dark Luxury Mode" description="Always active" enabled={true} locked />
            <SettingToggle label="Currency" description="BRL (R$)" enabled={true} />
            <SettingToggle label="Cloud Sync" description="Encrypted Backup" enabled={true} />
          </div>
        </div>
      );
    case TabOption.PROFILE:
      return (
        <div className="space-y-8 animate-fade-in">
          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="w-20 h-20 rounded-full border border-gold-500 p-1">
               <div className="w-full h-full rounded-full bg-graphite flex items-center justify-center text-xl font-display text-gold-500">
                 TH
               </div>
            </div>
            <div className="text-center">
              <h3 className="font-display font-medium text-white text-lg">Trusty Member</h3>
              <p className="text-xs text-gold-500/80 tracking-widest uppercase mt-1">Premium Account</p>
            </div>
          </div>
          <div className="space-y-4">
            <button 
              onClick={() => onNavigate(AppView.EDIT_PROFILE)}
              className="w-full py-3 px-4 border border-white/10 hover:border-gold-500/50 rounded-sm text-gray-300 text-sm hover:text-white transition-all text-center uppercase tracking-wider hover:bg-gold-500/5"
            >
              Edit Profile
            </button>
            <button className="w-full py-3 px-4 border border-white/10 hover:border-gold-500/50 rounded-sm text-gray-300 text-sm hover:text-white transition-all text-center uppercase tracking-wider hover:bg-gold-500/5">
              Change Password
            </button>
          </div>
        </div>
      );
    case TabOption.NOTIFICATIONS:
      return (
        <div className="space-y-8 animate-fade-in">
          <h3 className="text-xl font-display font-light text-white">Alert Config</h3>
          <div className="space-y-6">
            <SettingToggle label="Limit Alerts" description="Notify on cap reach" enabled={true} />
            <SettingToggle label="Opportunities" description="Weekly investment digest" enabled={false} />
            <SettingToggle label="Monthly Report" description="Executive summary PDF" enabled={true} />
          </div>
        </div>
      );
    default:
      return <div className="text-gray-500">Settings Unavailable.</div>;
  }
};

const SettingToggle: React.FC<{ label: string; description: string; enabled: boolean; locked?: boolean }> = ({ label, description, enabled, locked }) => (
  <div className="flex items-center justify-between py-2 group">
    <div>
      <p className="text-sm font-medium text-gray-200 group-hover:text-gold-500 transition-colors">{label}</p>
      <p className="text-xs text-gray-600 font-urbanist">{description}</p>
    </div>
    <div className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-colors duration-300 ${enabled ? 'bg-gold-500' : 'bg-white/10'} ${locked ? 'opacity-50 cursor-not-allowed' : ''}`}>
      <div className={`w-4 h-4 rounded-full bg-obsidian shadow-sm transform transition-transform duration-300 ${enabled ? 'translate-x-5' : 'translate-x-0'}`} />
    </div>
  </div>
);

export default SettingsDrawer;
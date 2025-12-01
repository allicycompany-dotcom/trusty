import React, { useState, useRef } from 'react';
import { 
  Camera, 
  ChevronLeft, 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Eye, 
  EyeOff, 
  CheckCircle, 
  Loader2 
} from './Icons';
import { AppView } from '../types';

interface EditProfileProps {
  onBack: () => void;
}

const EditProfile: React.FC<EditProfileProps> = ({ onBack }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Image Upload State
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: 'Trusty Member',
    displayName: 'Th. Finch',
    email: 'member@trustyhouse.on',
    phone: '+55 11 99999-9999',
    bio: 'Building empires and managing assets with precision.',
    notifications: true
  });

  const handleSave = () => {
    setIsLoading(true);
    // Simulate API Call
    setTimeout(() => {
      setIsLoading(false);
      setShowSuccess(true);
      // Hide success message after 3 seconds
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  const handleImageUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian animate-fade-in flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-obsidian/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-3xl mx-auto px-6 h-20 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="group flex items-center gap-2 text-gray-500 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs uppercase tracking-widest">Back</span>
          </button>
          <h1 className="font-display font-light text-xl text-white tracking-widest uppercase">
            Edit Profile
          </h1>
          <div className="w-10"></div> {/* Spacer for centering */}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow max-w-2xl mx-auto w-full px-6 py-10">
        
        {/* Avatar Section */}
        <div className="flex flex-col items-center mb-12 relative group">
          <div className="relative cursor-pointer" onClick={handleImageUploadClick}>
             {/* Glow Effect */}
            <div className="absolute inset-0 bg-gold-500 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            
            <div className="relative w-32 h-32 rounded-full border-2 border-gold-500/50 bg-graphite flex items-center justify-center overflow-hidden shadow-2xl">
               {profileImage ? (
                 <img src={profileImage} alt="Profile Preview" className="w-full h-full object-cover" />
               ) : (
                 <span className="font-display text-4xl text-gold-500">TH</span>
               )}
            </div>

            <button 
              onClick={(e) => { e.stopPropagation(); handleImageUploadClick(); }}
              className="absolute bottom-0 right-0 p-3 bg-gold-500 rounded-full text-obsidian shadow-lg hover:bg-white transition-colors duration-300 group-hover:scale-110"
            >
              <Camera size={18} strokeWidth={2} />
            </button>
            
            {/* Hidden File Input */}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              className="hidden" 
            />
          </div>
          <button 
            onClick={handleImageUploadClick} 
            className="mt-4 text-gray-500 text-xs uppercase tracking-widest hover:text-gold-500 transition-colors"
          >
            Change Photo
          </button>
        </div>

        {/* Form Container */}
        <div className="space-y-8">
          
          {/* Section: Personal Info */}
          <section className="space-y-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <SectionTitle title="Personal Information" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PremiumInput 
                label="Full Name" 
                value={formData.fullName} 
                icon={<User size={16} />}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              />
              <PremiumInput 
                label="Display Name (Optional)" 
                value={formData.displayName} 
                icon={<User size={16} />}
                onChange={(e) => setFormData({...formData, displayName: e.target.value})}
              />
            </div>
            
            <PremiumTextArea 
              label="Bio / Description" 
              value={formData.bio}
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
            />
          </section>

          {/* Section: Contact */}
          <section className="space-y-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <SectionTitle title="Contact Details" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PremiumInput 
                label="Email Address" 
                value={formData.email} 
                type="email"
                icon={<Mail size={16} />}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
              <PremiumInput 
                label="Phone Number" 
                value={formData.phone} 
                type="tel"
                icon={<Phone size={16} />}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </section>

          {/* Section: Security */}
          <section className="space-y-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
             <SectionTitle title="Security" />
             
             <div className="relative">
                <PremiumInput 
                  label="Password" 
                  value="password123" 
                  type={showPassword ? "text" : "password"}
                  icon={<Lock size={16} />}
                  onChange={() => {}}
                  readOnly
                />
                <button 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-[38px] text-gray-500 hover:text-gold-500 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                <div className="absolute right-14 top-[38px]">
                   <button className="text-[10px] text-gold-500 hover:text-white uppercase tracking-wider underline underline-offset-4">Reset</button>
                </div>
             </div>
          </section>

          {/* Section: Preferences */}
          <section className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
             <div className="flex items-center justify-between p-4 border border-white/5 bg-graphite rounded-sm hover:border-gold-500/20 transition-colors">
                <div>
                   <h4 className="text-gray-200 text-sm font-medium">Notifications</h4>
                   <p className="text-xs text-gray-500 mt-1">Receive updates about your assets</p>
                </div>
                <Toggle 
                  enabled={formData.notifications} 
                  onChange={() => setFormData({...formData, notifications: !formData.notifications})} 
                />
             </div>
          </section>

        </div>

        {/* Action Buttons */}
        <div className="mt-12 flex flex-col-reverse md:flex-row items-center gap-4 animate-slide-up" style={{ animationDelay: '0.5s' }}>
           <button 
             onClick={onBack}
             className="w-full md:w-auto py-4 px-8 text-xs text-gray-400 uppercase tracking-widest hover:text-white transition-colors"
           >
             Cancel
           </button>
           
           <button 
             onClick={handleSave}
             disabled={isLoading}
             className="w-full md:w-auto flex-1 bg-gold-500 text-black font-display font-semibold uppercase tracking-widest text-xs py-4 px-6 rounded-sm shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:bg-white transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
           >
             {isLoading ? (
               <>
                 <Loader2 size={16} className="animate-spin" />
                 Processing...
               </>
             ) : (
               <>
                 Save Changes
               </>
             )}
           </button>
        </div>

      </main>
      
      {/* Success Notification */}
      <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 transform ${showSuccess ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
         <div className="bg-obsidian border border-gold-500/30 px-6 py-4 rounded-sm shadow-2xl flex items-center gap-3">
            <CheckCircle size={20} className="text-gold-500" />
            <div>
               <p className="text-white text-sm font-medium">Success</p>
               <p className="text-gray-500 text-xs">Profile updated successfully.</p>
            </div>
         </div>
      </div>

    </div>
  );
};

/* --- Subcomponents --- */

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h3 className="text-xs font-bold text-gold-500 uppercase tracking-[0.2em] mb-4 border-l-2 border-gold-500 pl-3">
    {title}
  </h3>
);

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: React.ReactNode;
}

const PremiumInput: React.FC<InputProps> = ({ label, icon, className, ...props }) => (
  <div className="group relative">
    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-gold-500 transition-colors">
      {label}
    </label>
    <div className="relative">
      {icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-gold-500 transition-colors">
          {icon}
        </div>
      )}
      <input 
        className={`w-full bg-graphite border border-white/10 text-white text-sm font-urbanist placeholder-gray-700 py-3.5 ${icon ? 'pl-12' : 'pl-4'} pr-4 rounded-sm focus:outline-none focus:border-gold-500 focus:shadow-[0_0_15px_rgba(212,175,55,0.1)] transition-all duration-300 ${className}`}
        {...props}
      />
    </div>
  </div>
);

const PremiumTextArea: React.FC<any> = ({ label, ...props }) => (
  <div className="group">
    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-gold-500 transition-colors">
      {label}
    </label>
    <textarea 
      rows={4}
      className="w-full bg-graphite border border-white/10 text-white text-sm font-urbanist placeholder-gray-700 p-4 rounded-sm focus:outline-none focus:border-gold-500 focus:shadow-[0_0_15px_rgba(212,175,55,0.1)] transition-all duration-300 resize-none"
      {...props}
    />
  </div>
);

const Toggle: React.FC<{ enabled: boolean, onChange: () => void }> = ({ enabled, onChange }) => (
  <div 
    onClick={onChange}
    className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-colors duration-300 ${enabled ? 'bg-gold-500' : 'bg-white/10'}`}
  >
    <div className={`w-4 h-4 rounded-full bg-obsidian shadow-sm transform transition-transform duration-300 ${enabled ? 'translate-x-5' : 'translate-x-0'}`} />
  </div>
);

export default EditProfile;
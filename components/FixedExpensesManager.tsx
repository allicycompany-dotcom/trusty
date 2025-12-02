
import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  Save, 
  CheckSquare, 
  Square,
  Droplet,
  Zap,
  Wifi,
  Smartphone,
  Bus,
  ShoppingCart,
  GraduationCap,
  HeartPulse,
  Landmark,
  Briefcase,
  CreditCard,
  Shield,
  Plus,
  Loader2
} from './Icons';
import { FixedExpense } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface FixedExpensesManagerProps {
  expenses: FixedExpense[];
  onUpdateAll: (expenses: FixedExpense[]) => void;
  onBack: () => void;
}

interface ExpenseCategory {
  id: string;
  nameKey: string;
  defaultName: string;
  icon: React.ReactNode;
  isDebt: boolean;
}

const PREDEFINED_CATEGORIES: ExpenseCategory[] = [
  { id: 'rent', nameKey: 'Aluguel / Casa', defaultName: 'Residence', icon: <Briefcase size={18} />, isDebt: false },
  { id: 'water', nameKey: 'Água', defaultName: 'Water Bill', icon: <Droplet size={18} />, isDebt: false },
  { id: 'light', nameKey: 'Luz', defaultName: 'Electric Power', icon: <Zap size={18} />, isDebt: false },
  { id: 'internet', nameKey: 'Internet', defaultName: 'High-Speed Net', icon: <Wifi size={18} />, isDebt: false },
  { id: 'phone', nameKey: 'Telefone / Celular', defaultName: 'Mobile Plan', icon: <Smartphone size={18} />, isDebt: false },
  { id: 'transport', nameKey: 'Transporte', defaultName: 'Transport', icon: <Bus size={18} />, isDebt: false },
  { id: 'market', nameKey: 'Supermercado', defaultName: 'Groceries', icon: <ShoppingCart size={18} />, isDebt: false },
  { id: 'school', nameKey: 'Escola / Faculdade', defaultName: 'Education', icon: <GraduationCap size={18} />, isDebt: false },
  { id: 'health', nameKey: 'Plano de Saúde', defaultName: 'Health Insurance', icon: <HeartPulse size={18} />, isDebt: false },
  { id: 'insurance', nameKey: 'Seguros', defaultName: 'Insurance', icon: <Shield size={18} />, isDebt: false },
  { id: 'card', nameKey: 'Cartão de Crédito', defaultName: 'Credit Card', icon: <CreditCard size={18} />, isDebt: true },
  { id: 'loan', nameKey: 'Empréstimo', defaultName: 'Bank Loan', icon: <Landmark size={18} />, isDebt: true },
  { id: 'financing', nameKey: 'Financiamento', defaultName: 'Financing', icon: <Landmark size={18} />, isDebt: true },
];

const FixedExpensesManager: React.FC<FixedExpensesManagerProps> = ({ expenses, onUpdateAll, onBack }) => {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [noDebts, setNoDebts] = useState(false);
  
  // State for selections and values
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [values, setValues] = useState<Record<string, string>>({});
  const [customItems, setCustomItems] = useState<FixedExpense[]>([]);
  const [newCustomName, setNewCustomName] = useState('');

  // Initial Load: Map existing expenses to UI state
  useEffect(() => {
    const existingIds = new Set<string>();
    const existingValues: Record<string, string> = {};
    const existingCustom: FixedExpense[] = [];

    expenses.forEach(exp => {
      // Check if expense matches a predefined category by name (fuzzy match or exact)
      const predefined = PREDEFINED_CATEGORIES.find(cat => cat.nameKey === exp.name || cat.defaultName === exp.name);
      
      if (predefined) {
        existingIds.add(predefined.id);
        existingValues[predefined.id] = exp.amount.toString();
      } else {
        existingCustom.push(exp);
      }
    });

    setSelectedIds(existingIds);
    setValues(existingValues);
    setCustomItems(existingCustom);
  }, []); // Run once on mount

  const handleToggle = (id: string, isDebt: boolean) => {
    if (noDebts && isDebt) return; // Prevent toggling debts if "No Debts" is active

    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const handleValueChange = (id: string, val: string) => {
    setValues(prev => ({ ...prev, [id]: val }));
  };

  const handleAddCustom = () => {
    if (!newCustomName.trim()) return;
    const newId = `custom-${Date.now()}`;
    setCustomItems([...customItems, { id: newId, name: newCustomName, amount: 0, icon: 'C' }]);
    setNewCustomName('');
  };

  const handleUpdateCustomAmount = (id: string, val: string) => {
     setCustomItems(items => items.map(item => 
        item.id === id ? { ...item, amount: parseFloat(val) || 0 } : item
     ));
  };

  const handleRemoveCustom = (id: string) => {
     setCustomItems(items => items.filter(item => item.id !== id));
  };

  const handleSave = () => {
    setLoading(true);
    
    // Construct the final list
    const finalExpenses: FixedExpense[] = [];

    // Add selected predefined
    PREDEFINED_CATEGORIES.forEach(cat => {
      if (selectedIds.has(cat.id)) {
        if (noDebts && cat.isDebt) return; // Skip debt if no debts
        
        const amount = parseFloat(values[cat.id]?.replace(',', '.') || '0');
        finalExpenses.push({
          id: cat.id,
          name: cat.nameKey, // You might want to use translation here in a real app
          amount: amount,
          icon: cat.defaultName.charAt(0)
        });
      }
    });

    // Add custom items
    finalExpenses.push(...customItems);

    setTimeout(() => {
      onUpdateAll(finalExpenses);
      setLoading(false);
      onBack();
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] animate-fade-in flex flex-col text-white">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[#0C0C0C]/90 backdrop-blur-md border-b border-white/5 shadow-xl">
        <div className="max-w-3xl mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={onBack} className="group flex items-center gap-2 text-gray-500 hover:text-white transition-colors">
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs uppercase tracking-widest">Back</span>
          </button>
          <h1 className="font-display font-light text-lg text-white tracking-widest uppercase">
             Contas Fixas
          </h1>
          <div className="w-10"></div>
        </div>
      </div>

      <main className="flex-grow max-w-2xl mx-auto w-full px-6 py-10 space-y-10">
        
        {/* Intro */}
        <div className="text-center space-y-2">
           <h2 className="text-2xl font-display font-medium text-white">Selecione suas contas</h2>
           <p className="text-sm text-gray-500 font-urbanist">Marque o que você paga mensalmente para organizarmos seu fluxo.</p>
        </div>

        {/* No Debts Toggle */}
        <div 
          onClick={() => setNoDebts(!noDebts)}
          className={`flex items-center justify-between p-4 rounded-sm border cursor-pointer transition-all duration-300 ${noDebts ? 'bg-[#F2C94C]/10 border-[#F2C94C]/40' : 'bg-white/[0.02] border-white/10 hover:border-white/20'}`}
        >
           <div className="flex items-center gap-3">
              <div className={`w-5 h-5 flex items-center justify-center rounded-sm border transition-colors ${noDebts ? 'bg-[#F2C94C] border-[#F2C94C]' : 'border-gray-600'}`}>
                 {noDebts && <CheckSquare size={14} className="text-black" />}
              </div>
              <div>
                 <p className={`text-sm font-medium ${noDebts ? 'text-[#F2C94C]' : 'text-gray-300'}`}>Não tenho dívidas</p>
                 <p className="text-[10px] text-gray-500">Desabilita empréstimos e financiamentos</p>
              </div>
           </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-3">
           {PREDEFINED_CATEGORIES.map((cat) => {
             const isSelected = selectedIds.has(cat.id);
             const disabled = noDebts && cat.isDebt;
             
             return (
                <div 
                  key={cat.id}
                  className={`relative overflow-hidden group rounded-sm border transition-all duration-300 ${
                    disabled 
                      ? 'opacity-30 grayscale cursor-not-allowed border-transparent bg-transparent' 
                      : isSelected 
                        ? 'bg-[#1A1A1A] border-[#F2C94C]/30 shadow-[0_0_15px_rgba(242,201,76,0.05)]' 
                        : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04] cursor-pointer'
                  }`}
                >
                  <div className="flex items-center p-4 gap-4">
                     {/* Checkbox Area */}
                     <div 
                        onClick={() => !disabled && handleToggle(cat.id, cat.isDebt)}
                        className="flex items-center gap-4 flex-1 cursor-pointer"
                     >
                        <div className={`w-5 h-5 rounded-sm border flex items-center justify-center transition-all ${isSelected ? 'bg-[#F2C94C] border-[#F2C94C]' : 'border-gray-600 group-hover:border-gray-400'}`}>
                           {isSelected && <CheckSquare size={14} className="text-black" />}
                        </div>
                        
                        <div className={`w-8 h-8 rounded-sm bg-black border border-white/10 flex items-center justify-center transition-colors ${isSelected ? 'text-[#F2C94C] border-[#F2C94C]/20' : 'text-gray-500'}`}>
                           {cat.icon}
                        </div>
                        
                        <span className={`font-urbanist text-sm ${isSelected ? 'text-white' : 'text-gray-400'}`}>{cat.nameKey}</span>
                     </div>

                     {/* Value Input (Only visible if selected) */}
                     {isSelected && !disabled && (
                        <div className="w-32 animate-fade-in">
                           <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#F2C94C] text-xs">R$</span>
                              <input 
                                 type="number"
                                 placeholder="0,00"
                                 value={values[cat.id] || ''}
                                 onChange={(e) => handleValueChange(cat.id, e.target.value)}
                                 className="w-full bg-black border border-[#F2C94C]/30 rounded-sm py-2 pl-8 pr-2 text-right text-sm text-white focus:outline-none focus:shadow-[0_0_10px_rgba(242,201,76,0.1)]"
                                 autoFocus
                              />
                           </div>
                        </div>
                     )}
                  </div>
                </div>
             );
           })}
        </div>

        {/* Custom Items Section */}
        <div className="space-y-4 pt-4 border-t border-white/5">
           <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Outras Contas</h3>
           
           {/* List of Custom Items */}
           {customItems.map(item => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-[#1A1A1A] border border-white/10 rounded-sm">
                 <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-[#F2C94C] rounded-sm flex items-center justify-center">
                       <CheckSquare size={14} className="text-black" />
                    </div>
                    <span className="text-sm text-white">{item.name}</span>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="relative w-32">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">R$</span>
                        <input 
                           type="number"
                           value={item.amount || ''}
                           onChange={(e) => handleUpdateCustomAmount(item.id, e.target.value)}
                           className="w-full bg-black border border-white/10 rounded-sm py-2 pl-8 pr-2 text-right text-sm text-white focus:outline-none focus:border-[#F2C94C]"
                        />
                    </div>
                    <button onClick={() => handleRemoveCustom(item.id)} className="text-gray-600 hover:text-red-500 transition-colors">
                       <Plus size={18} className="rotate-45" /> {/* Close Icon style */}
                    </button>
                 </div>
              </div>
           ))}

           {/* Add Input */}
           <div className="flex items-center gap-2 group">
              <div className="relative flex-1">
                 <Plus size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#F2C94C] transition-colors" />
                 <input 
                    type="text"
                    value={newCustomName}
                    onChange={(e) => setNewCustomName(e.target.value)}
                    placeholder="Adicionar outra conta fixa..."
                    className="w-full bg-transparent border border-dashed border-white/20 text-white text-sm py-3 pl-12 pr-4 rounded-sm focus:outline-none focus:border-[#F2C94C] focus:bg-[#1A1A1A] transition-all"
                    onKeyDown={(e) => e.key === 'Enter' && handleAddCustom()}
                 />
              </div>
              <button 
                 onClick={handleAddCustom}
                 disabled={!newCustomName}
                 className="p-3 bg-white/5 hover:bg-[#F2C94C] hover:text-black rounded-sm text-gray-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                 <Plus size={18} />
              </button>
           </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 sticky bottom-6 z-20">
           <button 
              onClick={handleSave}
              disabled={loading}
              className="w-full py-4 bg-[#F2C94C] text-[#0C0C0C] font-display font-medium uppercase tracking-[0.2em] text-xs rounded-sm hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300 flex items-center justify-center gap-3 shadow-lg"
           >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              Salvar Contas Fixas
           </button>
        </div>

      </main>
    </div>
  );
};

export default FixedExpensesManager;


export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: string;
}

export interface FixedExpense {
  id: string;
  name: string;
  amount: number;
  icon?: string; // e.g., 'A' for Apartment
}

export interface InvestmentItem {
  id: string;
  name: string;
  type: string; // 'Stock', 'Crypto', 'Fixed', 'Real Estate'
  value: number;
  originalValue: number;
  startDate: string;
  code: string;
}

export type TradeType = 'LONG' | 'SHORT';
export type TradeCategory = 'CRYPTO' | 'STOCK' | 'FOREX' | 'ETF' | 'COMMODITY';

export interface Trade {
  id: string;
  asset: string; // e.g. BTC/USD
  category: TradeCategory;
  type: TradeType;
  entryPrice: number;
  currentPrice: number; // Simulated live price
  quantity: number;
  date: string;
  targetPrice?: number;
  stopLoss?: number;
  status: 'OPEN' | 'CLOSED';
}

export interface ExpenseCategory {
  name: string;
  amount: number;
  limit: number;
  color: string;
}

export interface AppUpdate {
  version: string;
  date: string;
  cost: number;
  description: string;
}

export interface SalaryConfig {
  amount: number;
  frequency: 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY';
  payDay: number; // Day of month (1-31) or Day of week (1-7, Mon-Sun)
  notificationEnabled: boolean;
}

export enum TabOption {
  GENERAL = 'Geral',
  PROFILE = 'Perfil',
  NOTIFICATIONS = 'Notificações',
  SECURITY = 'Segurança'
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  EDIT_PROFILE = 'EDIT_PROFILE',
  MANAGE_EXPENSES = 'MANAGE_EXPENSES',
  MANAGE_INVESTMENTS = 'MANAGE_INVESTMENTS',
  MANAGE_SALARY = 'MANAGE_SALARY',
  TRADER_ZONE = 'TRADER_ZONE'
}

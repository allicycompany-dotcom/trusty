export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: string;
}

export interface Investment {
  id: string;
  name: string;
  value: number;
  roi: number; // Return on Investment in %
  allocation: number; // Percentage of portfolio
  color: string;
}

export interface ExpenseCategory {
  name: string;
  amount: number;
  limit: number;
  color: string;
}

export enum TabOption {
  GENERAL = 'Geral',
  PROFILE = 'Perfil',
  NOTIFICATIONS = 'Notificações',
  SECURITY = 'Segurança'
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  EDIT_PROFILE = 'EDIT_PROFILE'
}
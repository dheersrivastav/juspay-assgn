export interface User {
  id: string;
  name: string;
  avatar: string;
  email: string;
}

export interface Order {
  id: string;
  user: User;
  project: string;
  address: string;
  date: string;
  status: 'in-progress' | 'complete' | 'pending' | 'approved' | 'rejected';
}

export interface DashboardStats {
  customers: {
    value: number;
    change: number;
    trend: 'up' | 'down';
  };
  orders: {
    value: number;
    change: number;
    trend: 'up' | 'down';
  };
  revenue: {
    value: number;
    change: number;
    trend: 'up' | 'down';
  };
  growth: {
    value: number;
    change: number;
    trend: 'up' | 'down';
  };
}

export interface ChartData {
  name: string;
  value?: number;
  current?: number;
  previous?: number;
}

export interface Product {
  name: string;
  price: number;
  quantity: number;
  amount: number;
}

export interface LocationRevenue {
  location: string;
  revenue: number;
}

export interface SalesChannel {
  name: string;
  value: number;
  color: string;
}

export interface Notification {
  id: string;
  message: string;
  time: string;
  icon: string;
}

export interface Activity {
  id: string;
  message: string;
  time: string;
  user: User;
}

export interface Contact {
  id: string;
  name: string;
  avatar: string;
}

export interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  href?: string;
  children?: SidebarItem[];
  isActive?: boolean;
}

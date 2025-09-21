import { DashboardStats, ChartData, Product, LocationRevenue, SalesChannel, Notification, Activity, Contact, Order } from '../types';

export const dashboardStats: DashboardStats = {
  customers: {
    value: 3781,
    change: 11.01,
    trend: 'up'
  },
  orders: {
    value: 1219,
    change: 0.03,
    trend: 'down'
  },
  revenue: {
    value: 695,
    change: 15.03,
    trend: 'up'
  },
  growth: {
    value: 30.1,
    change: 6.08,
    trend: 'up'
  }
};

export const projectionsData: ChartData[] = [
  { name: 'Jan', value: 20 },
  { name: 'Feb', value: 25 },
  { name: 'Mar', value: 18 },
  { name: 'Apr', value: 28 },
  { name: 'May', value: 22 },
  { name: 'Jun', value: 30 }
];

export const revenueData: ChartData[] = [
  { name: 'Jan', current: 15, previous: 12 },
  { name: 'Feb', current: 18, previous: 15 },
  { name: 'Mar', current: 12, previous: 18 },
  { name: 'Apr', current: 22, previous: 20 },
  { name: 'May', current: 25, previous: 22 },
  { name: 'Jun', current: 28, previous: 25 }
];

export const topProducts: Product[] = [
  { name: 'ASOS Ridley High Waist', price: 79.49, quantity: 82, amount: 6518.18 },
  { name: 'Marco Lightweight Shirt', price: 128.50, quantity: 37, amount: 4754.50 },
  { name: 'Half Sleeve Shirt', price: 39.99, quantity: 64, amount: 2559.36 },
  { name: 'Lightweight Jacket', price: 20.00, quantity: 184, amount: 3680.00 },
  { name: 'Marco Shoes', price: 79.49, quantity: 64, amount: 1965.81 }
];

export const locationRevenue: LocationRevenue[] = [
  { location: 'New York', revenue: 72 },
  { location: 'San Francisco', revenue: 39 },
  { location: 'Sydney', revenue: 25 },
  { location: 'Singapore', revenue: 61 }
];

export const salesChannels: SalesChannel[] = [
  { name: 'Direct', value: 300.56, color: '#10b981' },
  { name: 'Affiliate', value: 135.18, color: '#8b5cf6' },
  { name: 'Sponsored', value: 154.02, color: '#06b6d4' },
  { name: 'E-mail', value: 48.96, color: '#3b82f6' }
];

export const notifications: Notification[] = [
  { id: '1', message: 'You have a bug that needs to be fixed', time: 'Just now', icon: 'bug' },
  { id: '2', message: 'New user registered', time: '59 minutes ago', icon: 'user' },
  { id: '3', message: 'You have a bug that needs to be fixed', time: '12 hours ago', icon: 'bug' },
  { id: '4', message: 'Andi Lane subscribed to you', time: 'Today, 11:59 AM', icon: 'bell' }
];

export const activities: Activity[] = [
  { id: '1', message: 'You have a bug that needs to be fixed', time: 'Just now', user: { id: '1', name: 'User 1', avatar: '/avatars/user1.jpg', email: 'user1@example.com' } },
  { id: '2', message: 'Released a new version', time: '59 minutes ago', user: { id: '2', name: 'User 2', avatar: '/avatars/user2.jpg', email: 'user2@example.com' } },
  { id: '3', message: 'Submitted a bug', time: '12 hours ago', user: { id: '3', name: 'User 3', avatar: '/avatars/user3.jpg', email: 'user3@example.com' } },
  { id: '4', message: 'Modified A data in Page X', time: 'Today, 11:59 AM', user: { id: '4', name: 'User 4', avatar: '/avatars/user4.jpg', email: 'user4@example.com' } },
  { id: '5', message: 'Deleted a page in Project X', time: 'Feb 2, 2023', user: { id: '5', name: 'User 5', avatar: '/avatars/user5.jpg', email: 'user5@example.com' } }
];

export const contacts: Contact[] = [
  { id: '1', name: 'Natali Craig', avatar: '/avatars/natali.jpg' },
  { id: '2', name: 'Drew Cano', avatar: '/avatars/drew.jpg' },
  { id: '3', name: 'Orlando Diggs', avatar: '/avatars/orlando.jpg' },
  { id: '4', name: 'Andi Lane', avatar: '/avatars/andi.jpg' },
  { id: '5', name: 'Kate Morrison', avatar: '/avatars/kate.jpg' },
  { id: '6', name: 'Koray Okumus', avatar: '/avatars/koray.jpg' }
];

export const orders: Order[] = [
  {
    id: 'CM9801',
    user: { id: '1', name: 'Natali Craig', avatar: '/avatars/natali.jpg', email: 'natali@example.com' },
    project: 'Landing Page',
    address: 'Meadow Lane Oakland',
    date: 'Just now',
    status: 'in-progress'
  },
  {
    id: 'CM9802',
    user: { id: '2', name: 'Drew Cano', avatar: '/avatars/drew.jpg', email: 'drew@example.com' },
    project: 'Mobile App',
    address: 'Oak Street San Francisco',
    date: 'Feb 2, 2023',
    status: 'complete'
  },
  {
    id: 'CM9803',
    user: { id: '3', name: 'Orlando Diggs', avatar: '/avatars/orlando.jpg', email: 'orlando@example.com' },
    project: 'Dashboard',
    address: 'Pine Avenue Los Angeles',
    date: 'Feb 1, 2023',
    status: 'pending'
  },
  {
    id: 'CM9804',
    user: { id: '4', name: 'Andi Lane', avatar: '/avatars/andi.jpg', email: 'andi@example.com' },
    project: 'E-commerce',
    address: 'Nest Lane Olivette',
    date: 'Jan 31, 2023',
    status: 'approved'
  },
  {
    id: 'CM9805',
    user: { id: '5', name: 'Kate Morrison', avatar: '/avatars/kate.jpg', email: 'kate@example.com' },
    project: 'Blog',
    address: 'Cedar Road Portland',
    date: 'Jan 30, 2023',
    status: 'rejected'
  }
];

// Duplicate orders for pagination demo
export const allOrders: Order[] = [...orders, ...orders, ...orders, ...orders];

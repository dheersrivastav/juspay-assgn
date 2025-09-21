import React, { useState } from 'react';
import { 
  Star, 
  Folder, 
  ShoppingCart, 
  LayoutDashboard, 
  BookOpen, 
  User, 
  Megaphone, 
  FileText, 
  Users, 
  Settings, 
  Briefcase, 
  MessageSquare, 
  Share2,
  ChevronRight,
  ChevronDown
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/cn';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  children?: SidebarItem[];
  isActive?: boolean;
}

const sidebarItems: SidebarItem[] = [
  {
    id: 'favorites',
    label: 'Favorites',
    icon: Star,
    children: [
      { id: 'overview', label: 'Overview', icon: Star, href: '/' },
      { id: 'projects', label: 'Projects', icon: Folder, href: '/projects' }
    ]
  },
  {
    id: 'dashboards',
    label: 'Dashboards',
    icon: LayoutDashboard,
    children: [
      { id: 'default', label: 'Default', icon: LayoutDashboard, href: '/dashboard', isActive: true },
      { id: 'ecommerce', label: 'eCommerce', icon: ShoppingCart, href: '/ecommerce' },
      { id: 'projects-dash', label: 'Projects', icon: Folder, href: '/projects-dashboard' },
      { id: 'courses', label: 'Online Courses', icon: BookOpen, href: '/courses' }
    ]
  },
  {
    id: 'pages',
    label: 'Pages',
    icon: User,
    children: [
      { id: 'user-profile', label: 'User Profile', icon: User, href: '/profile' },
      { id: 'overview-page', label: 'Overview', icon: Star, href: '/overview' },
      { id: 'projects-page', label: 'Projects', icon: Folder, href: '/projects' },
      { id: 'campaigns', label: 'Campaigns', icon: Megaphone, href: '/campaigns' },
      { id: 'documents', label: 'Documents', icon: FileText, href: '/documents' },
      { id: 'followers', label: 'Followers', icon: Users, href: '/followers' },
      { id: 'account', label: 'Account', icon: Settings, href: '/account' },
      { id: 'corporate', label: 'Corporate', icon: Briefcase, href: '/corporate' },
      { id: 'blog', label: 'Blog', icon: MessageSquare, href: '/blog' },
      { id: 'social', label: 'Social', icon: Share2, href: '/social' }
    ]
  }
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (view: string) => void;
  currentView?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onNavigate, currentView }) => {
  const { theme } = useTheme();
  const [expandedItems, setExpandedItems] = useState<string[]>(['dashboards', 'pages']);

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const renderSidebarItem = (item: SidebarItem, level = 0) => {
    const Icon = item.icon;
    const isExpanded = expandedItems.includes(item.id);
    const hasChildren = item.children && item.children.length > 0;

    return (
      <div key={item.id}>
        <div
          className={cn(
            'flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer',
            level > 0 && 'ml-4',
            (item.isActive || 
             (item.id === 'default' && currentView === 'dashboard') || 
             (item.id === 'orders' && currentView === 'orders') ||
             (item.id === 'ecommerce' && currentView === 'ecommerce') ||
             (item.id === 'projects-dash' && currentView === 'projects') ||
             (item.id === 'courses' && currentView === 'courses') ||
             (item.id === 'overview' && currentView === 'overview') ||
             (item.id === 'projects' && currentView === 'projects') ||
             (item.id === 'campaigns' && currentView === 'campaigns') ||
             (item.id === 'documents' && currentView === 'documents') ||
             (item.id === 'followers' && currentView === 'followers') ||
             (item.id === 'account' && currentView === 'account') ||
             (item.id === 'corporate' && currentView === 'corporate') ||
             (item.id === 'blog' && currentView === 'blog') ||
             (item.id === 'social' && currentView === 'social'))
              ? 'bg-primary text-primary-foreground' 
              : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
          )}
          onClick={() => {
            if (hasChildren) {
              toggleExpanded(item.id);
            } else if (item.href) {
              // Handle navigation for all items
              if (item.id === 'orders') {
                onNavigate?.('orders');
              } else if (item.id === 'default') {
                onNavigate?.('dashboard');
              } else if (item.id === 'ecommerce') {
                onNavigate?.('ecommerce');
              } else if (item.id === 'projects-dash') {
                onNavigate?.('projects');
              } else if (item.id === 'courses') {
                onNavigate?.('courses');
              } else if (item.id === 'overview') {
                onNavigate?.('overview');
              } else if (item.id === 'projects') {
                onNavigate?.('projects');
              } else if (item.id === 'campaigns') {
                onNavigate?.('campaigns');
              } else if (item.id === 'documents') {
                onNavigate?.('documents');
              } else if (item.id === 'followers') {
                onNavigate?.('followers');
              } else if (item.id === 'account') {
                onNavigate?.('account');
              } else if (item.id === 'corporate') {
                onNavigate?.('corporate');
              } else if (item.id === 'blog') {
                onNavigate?.('blog');
              } else if (item.id === 'social') {
                onNavigate?.('social');
              } else {
                // Default to dashboard for any other items
                onNavigate?.('dashboard');
              }
              onClose();
            }
          }}
        >
          <div className="flex items-center gap-3">
            <Icon className="w-4 h-4" />
            <span>{item.label}</span>
          </div>
          {hasChildren && (
            <div className="flex items-center">
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </div>
          )}
        </div>
        
        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {item.children?.map(child => renderSidebarItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={cn(
        'fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-50 transform transition-transform duration-300 ease-in-out',
        isOpen ? 'translate-x-0' : '-translate-x-full',
        'lg:translate-x-0 lg:static lg:z-auto',
        'md:w-72'
      )}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-2 px-6 py-4 border-b border-border">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">B</span>
            </div>
            <span className="text-xl font-bold text-foreground">ByeWind</span>
          </div>

          {/* User info */}
          <div className="px-6 py-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  A
                </div>
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  H
                </div>
                <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  K
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                MAKIREDDI KIRAN BABU
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
            {sidebarItems.map(item => renderSidebarItem(item))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;

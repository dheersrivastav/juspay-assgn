import React, { useState } from 'react';
import { 
  Search, 
  Sun, 
  Moon, 
  Bell, 
  User, 
  Menu,
  Grid,
  Clock,
  Square
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
  showBreadcrumb?: boolean;
  breadcrumb?: string;
}

const Header: React.FC<HeaderProps> = ({ 
  title, 
  onMenuClick, 
  showBreadcrumb = true, 
  breadcrumb = "Dashboards / Default" 
}) => {
  const { theme, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-card border-b border-border px-4 py-3 lg:px-6">
      <div className="flex items-center justify-between">
        {/* Left side */}
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-md hover:bg-accent"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Title */}
          <div className="flex flex-col">
            <h1 className="text-lg font-semibold text-foreground">{title}</h1>
            {showBreadcrumb && (
              <p className="text-sm text-muted-foreground">{breadcrumb}</p>
            )}
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Q Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-64 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-muted-foreground">
              /
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-md hover:bg-accent">
              <Grid className="w-4 h-4" />
            </button>
            
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-md hover:bg-accent"
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>

            <button className="p-2 rounded-md hover:bg-accent relative">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>

            <button className="p-2 rounded-md hover:bg-accent">
              <Clock className="w-4 h-4" />
            </button>

            <button className="p-2 rounded-md hover:bg-accent">
              <Square className="w-4 h-4" />
            </button>

            <button className="p-2 rounded-md hover:bg-accent">
              <User className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

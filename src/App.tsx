import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import RightSidebar from './components/RightSidebar';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import OrdersList from './pages/OrdersList';
import './index.css';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');

  const getPageTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Home Page - Dark';
      case 'orders':
        return 'Orders List - Dark';
      case 'ecommerce':
        return 'eCommerce Dashboard - Dark';
      case 'projects':
        return 'Projects Dashboard - Dark';
      case 'courses':
        return 'Online Courses - Dark';
      case 'overview':
        return 'User Overview - Dark';
      case 'campaigns':
        return 'Campaigns - Dark';
      case 'documents':
        return 'Documents - Dark';
      case 'followers':
        return 'Followers - Dark';
      case 'account':
        return 'Account Settings - Dark';
      case 'corporate':
        return 'Corporate - Dark';
      case 'blog':
        return 'Blog - Dark';
      case 'social':
        return 'Social - Dark';
      default:
        return 'Home Page - Dark';
    }
  };

  const getBreadcrumb = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Dashboards / Default';
      case 'orders':
        return 'Dashboards / Orders List';
      case 'ecommerce':
        return 'Dashboards / eCommerce';
      case 'projects':
        return 'Dashboards / Projects';
      case 'courses':
        return 'Dashboards / Online Courses';
      case 'overview':
        return 'Pages / User Profile / Overview';
      case 'campaigns':
        return 'Pages / User Profile / Campaigns';
      case 'documents':
        return 'Pages / User Profile / Documents';
      case 'followers':
        return 'Pages / User Profile / Followers';
      case 'account':
        return 'Pages / Account';
      case 'corporate':
        return 'Pages / Corporate';
      case 'blog':
        return 'Pages / Blog';
      case 'social':
        return 'Pages / Social';
      default:
        return 'Dashboards / Default';
    }
  };

  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-background text-foreground">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/*" element={
              <div className="flex h-screen">
                {/* Sidebar */}
                <Sidebar 
                  isOpen={sidebarOpen} 
                  onClose={() => setSidebarOpen(false)}
                  onNavigate={setCurrentView}
                  currentView={currentView}
                />
                
                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                  {/* Header */}
                  <Header 
                    title={getPageTitle()}
                    onMenuClick={() => setSidebarOpen(!sidebarOpen)}
                    showBreadcrumb={true}
                    breadcrumb={getBreadcrumb()}
                  />
                  
                  {/* Page Content */}
                  <main className="flex-1 overflow-auto">
                    {currentView === 'dashboard' && <Dashboard />}
                    {currentView === 'orders' && <OrdersList />}
                    {currentView === 'ecommerce' && <OrdersList />}
                    {currentView === 'projects' && <OrdersList />}
                    {currentView === 'courses' && <OrdersList />}
                    {currentView === 'overview' && <OrdersList />}
                    {currentView === 'campaigns' && <OrdersList />}
                    {currentView === 'documents' && <OrdersList />}
                    {currentView === 'followers' && <OrdersList />}
                    {currentView === 'account' && <OrdersList />}
                    {currentView === 'corporate' && <OrdersList />}
                    {currentView === 'blog' && <OrdersList />}
                    {currentView === 'social' && <OrdersList />}
                  </main>
                </div>
                
                {/* Right Sidebar - Show on main dashboard views */}
                {(currentView === 'dashboard' || currentView === 'orders' || currentView === 'ecommerce' || currentView === 'projects' || currentView === 'courses') && (
                  <RightSidebar />
                )}
              </div>
            } />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;

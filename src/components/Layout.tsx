import React from 'react';
import { LayoutDashboard, History, BookHeart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-brand-50 pb-20">
      {/* Header */}
      <header className="bg-brand-800 text-white p-4 shadow-md sticky top-0 z-10">
        <div className="flex items-center justify-between max-w-2xl mx-auto w-full">
          <div className="flex items-center space-x-2">
            <BookHeart className="w-6 h-6" />
            <h1 className="text-xl font-semibold tracking-wide">每日心情测评</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-2xl mx-auto w-full p-4">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-brand-100 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-20">
        <div className="max-w-2xl mx-auto flex justify-around p-2">
          <Link
            to="/"
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
              isActive('/') ? 'text-brand-800 bg-brand-50' : 'text-gray-400 hover:text-brand-600'
            }`}
          >
            <LayoutDashboard className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">测评</span>
          </Link>
          <Link
            to="/history"
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
              isActive('/history') ? 'text-brand-800 bg-brand-50' : 'text-gray-400 hover:text-brand-600'
            }`}
          >
            <History className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">记录</span>
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Layout;

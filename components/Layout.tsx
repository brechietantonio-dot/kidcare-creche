
import React from 'react';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, userRole }) => {
  const menuItems = [
    { id: 'dashboard', icon: 'fa-chart-pie', label: 'Início', roles: [UserRole.ADMIN, UserRole.PARENT, UserRole.EDUCATOR] },
    { id: 'kids', icon: 'fa-child', label: 'Crianças', roles: [UserRole.ADMIN, UserRole.EDUCATOR] },
    { id: 'diary', icon: 'fa-book-open', label: 'Diário Digital', roles: [UserRole.PARENT, UserRole.EDUCATOR] },
    { id: 'communication', icon: 'fa-comments', label: 'Mensagens', roles: [UserRole.ADMIN, UserRole.PARENT, UserRole.EDUCATOR] },
    { id: 'pedagogy', icon: 'fa-graduation-cap', label: 'Pedagógico', roles: [UserRole.ADMIN, UserRole.EDUCATOR] },
    { id: 'shop', icon: 'fa-shopping-bag', label: 'Loja', roles: [UserRole.PARENT, UserRole.ADMIN] },
    { id: 'financial', icon: 'fa-credit-card', label: 'Financeiro', roles: [UserRole.ADMIN, UserRole.PARENT, UserRole.FINANCIAL] },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-indigo-600 flex items-center gap-2">
            <i className="fas fa-rocket"></i>
            <span>KiddieCare</span>
          </h1>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-1">
          {menuItems.filter(item => item.roles.includes(userRole)).map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-sm' 
                : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <i className={`fas ${item.icon} w-5`}></i>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 px-2 py-3">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
              {userRole[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">Usuário {userRole}</p>
              <p className="text-xs text-slate-500 truncate">Sair da conta</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <h2 className="text-xl font-semibold text-slate-800">
            {menuItems.find(m => m.id === activeTab)?.label}
          </h2>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600">
              <i className="fas fa-bell"></i>
            </button>
            <div className="h-8 w-px bg-slate-200"></div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-slate-700">Creche "Pequenos Passos"</span>
              <i className="fas fa-chevron-down text-xs text-slate-400"></i>
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
        
        {/* Mobile Navigation */}
        <nav className="md:hidden h-16 bg-white border-t border-slate-200 flex justify-around items-center px-4 fixed bottom-0 left-0 right-0 z-50">
           {menuItems.filter(item => item.roles.includes(userRole)).slice(0, 5).map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 ${
                activeTab === item.id ? 'text-indigo-600' : 'text-slate-400'
              }`}
            >
              <i className={`fas ${item.icon}`}></i>
              <span className="text-[10px] uppercase font-bold tracking-tight">{item.label.split(' ')[0]}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
};

export default Layout;

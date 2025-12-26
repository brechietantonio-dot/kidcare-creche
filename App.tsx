
import React, { useState } from 'react';
import { UserRole } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import KidsManager from './components/KidsManager';
import InternalShop from './components/InternalShop';
import Communication from './components/Communication';
import Financial from './components/Financial';
import Pedagogical from './components/Pedagogical';

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole>(UserRole.ADMIN);
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard role={userRole} />;
      case 'kids': return <KidsManager />;
      case 'shop': return <InternalShop />;
      case 'communication': return <Communication />;
      case 'financial': return <Financial />;
      case 'pedagogy': return <Pedagogical />;
      default: return <Dashboard role={userRole} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} userRole={userRole}>
      {renderContent()}
    </Layout>
  );
};

export default App;

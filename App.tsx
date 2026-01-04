import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Maintenance, Security, Emergency, Utilities } from './components/Operations';
import { Financials, Governance, Directory, PublicPane } from './components/Administrative';
import { Communication, Familial } from './components/Community';
import { AIAssistant } from './components/AIAssistant';
import { MOCK_USER } from './constants';
import { Pane, User } from './types';

const App: React.FC = () => {
  const [currentPane, setPane] = useState<Pane>(Pane.DASHBOARD);
  const [currentUser, setUser] = useState<User>(MOCK_USER);
  const [isAssistantOpen, setAssistantOpen] = useState(false);

  const renderContent = () => {
    switch (currentPane) {
      case Pane.DASHBOARD: return <Dashboard />;
      case Pane.MAINTENANCE: return <Maintenance />;
      case Pane.SECURITY: return <Security />;
      case Pane.EMERGENCY: return <Emergency />;
      case Pane.UTILITIES: return <Utilities />;
      case Pane.FINANCIAL: return <Financials />;
      case Pane.GOVERNANCE: return <Governance />;
      case Pane.ORG: return <Directory />;
      case Pane.PUBLIC: return <PublicPane />;
      case Pane.COMMUNICATION: return <Communication />;
      case Pane.FAMILIAL: return <Familial />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout 
      currentPane={currentPane} 
      setPane={setPane} 
      currentUser={currentUser} 
      setUser={setUser}
      toggleAssistant={() => setAssistantOpen(!isAssistantOpen)}
    >
      {renderContent()}
      <AIAssistant 
        isOpen={isAssistantOpen} 
        onClose={() => setAssistantOpen(false)}
        currentPane={currentPane}
      />
    </Layout>
  );
};

export default App;

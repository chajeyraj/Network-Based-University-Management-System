import React, { useState } from 'react';
import { LecturerHeader } from './LecturerHeader';
import { TabNavigation } from './TabNavigation';
import { UploadResultsPage } from './UploadResultsPage';
import { MyModulesPage } from './MyModulesPage';
import { StatisticsPage } from './StatisticsPage';
interface LecturerPortalProps {
  onLogout: () => void;
}
export function LecturerPortal({
  onLogout
}: LecturerPortalProps) {
  const [activeTab, setActiveTab] = useState('upload');
  const renderContent = () => {
    switch (activeTab) {
      case 'upload':
        return <UploadResultsPage />;
      case 'modules':
        return <MyModulesPage />;
      case 'statistics':
        return <StatisticsPage />;
      default:
        return <UploadResultsPage />;
    }
  };
  return <div className="w-full">
      <LecturerHeader onLogout={onLogout} />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="mt-6">{renderContent()}</div>
      </div>
    </div>;
}
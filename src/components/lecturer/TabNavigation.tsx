import React from 'react'
import { FileTextIcon, BookOpenIcon, BarChartIcon } from 'lucide-react'
interface TabNavigationProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}
export function TabNavigation({ activeTab, setActiveTab }: TabNavigationProps) {
  return (
    <div className="bg-gray-100 rounded-full p-1 flex gap-1">
      <button
        className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${activeTab === 'upload' ? 'bg-white shadow-sm font-medium' : 'hover:bg-gray-200'}`}
        onClick={() => setActiveTab('upload')}
      >
        <FileTextIcon className="h-5 w-5" />
        <span>Upload Results</span>
      </button>
      <button
        className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${activeTab === 'modules' ? 'bg-white shadow-sm font-medium' : 'hover:bg-gray-200'}`}
        onClick={() => setActiveTab('modules')}
      >
        <BookOpenIcon className="h-5 w-5" />
        <span>My Modules</span>
      </button>
      <button
        className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${activeTab === 'statistics' ? 'bg-white shadow-sm font-medium' : 'hover:bg-gray-200'}`}
        onClick={() => setActiveTab('statistics')}
      >
        <BarChartIcon className="h-5 w-5" />
        <span>Statistics</span>
      </button>
    </div>
  )
}

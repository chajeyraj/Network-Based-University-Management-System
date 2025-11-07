import React from 'react';
import { GraduationCapIcon, LogOutIcon } from 'lucide-react';
interface LecturerHeaderProps {
  onLogout: () => void;
}
export function LecturerHeader({
  onLogout
}: LecturerHeaderProps) {
  return <header className="w-full border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-purple-600 p-2 rounded-md">
            <GraduationCapIcon className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-medium text-gray-900">
              Lecturer Portal
            </h1>
            <p className="text-sm text-gray-600">Manage modules and results</p>
          </div>
        </div>
        <div className="flex items-center">
          <div className="text-right mr-4">
            <h2 className="font-medium text-gray-900">Dr. Sarah Johnson</h2>
            <p className="text-sm text-gray-600">
              sarah.johnson@university.edu
            </p>
          </div>
          <button className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 hover:bg-gray-50" onClick={onLogout}>
            <LogOutIcon className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>;
}
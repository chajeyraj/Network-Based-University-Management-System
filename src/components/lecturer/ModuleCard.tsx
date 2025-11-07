import React from 'react';
import { BookIcon, UsersIcon, BarChart2Icon } from 'lucide-react';
interface ModuleProps {
  module: {
    code: string;
    title: string;
    semester: string;
    credits: number;
    description: string;
    enrolled: number;
    results: number;
    average: number;
  };
}
export function ModuleCard({
  module
}: ModuleProps) {
  return <div className="border border-gray-200 rounded-lg p-6">
      <div className="flex justify-between items-start mb-2">
        <div>
          <span className="inline-block bg-black text-white text-xs font-medium px-2 py-1 rounded-md mb-2">
            {module.code}
          </span>
          <h3 className="text-lg font-medium text-gray-900">{module.title}</h3>
          <p className="text-sm text-gray-500 mt-1">
            {module.semester} • {module.credits} Credits
          </p>
        </div>
        <BookIcon className="h-5 w-5 text-gray-400" />
      </div>
      <p className="text-sm text-gray-700 mt-2 mb-4">{module.description}</p>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-md p-3 flex flex-col items-center">
          <UsersIcon className="h-5 w-5 text-blue-600 mb-1" />
          <span className="text-xl font-semibold text-blue-600">
            {module.enrolled}
          </span>
          <span className="text-xs text-blue-800">Enrolled</span>
        </div>
        <div className="bg-green-50 rounded-md p-3 flex flex-col items-center">
          <BarChart2Icon className="h-5 w-5 text-green-600 mb-1" />
          <span className="text-xl font-semibold text-green-600">
            {module.results}
          </span>
          <span className="text-xs text-green-800">Results</span>
        </div>
        <div className="bg-purple-50 rounded-md p-3 flex flex-col items-center">
          <span className="text-xl font-semibold text-purple-600">
            {module.average}%
          </span>
          <span className="text-xs text-purple-800">Average</span>
        </div>
      </div>
    </div>;
}
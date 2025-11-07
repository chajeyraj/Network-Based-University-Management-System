import React from 'react';
import { ModuleCard } from './ModuleCard';
export function MyModulesPage() {
  const modules = [{
    code: 'CS101',
    title: 'Introduction to Programming',
    semester: 'Semester 1',
    credits: 4,
    description: 'Fundamental programming concepts using Java',
    enrolled: 4,
    results: 2,
    average: 86.5
  }, {
    code: 'CS201',
    title: 'Object-Oriented Programming',
    semester: 'Semester 3',
    credits: 3,
    description: 'Advanced OOP concepts and design patterns',
    enrolled: 4,
    results: 1,
    average: 92.0
  }];
  return <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900">My Modules</h2>
      <p className="text-gray-600 mt-1 mb-6">
        Overview of modules you are teaching
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {modules.map(module => <ModuleCard key={module.code} module={module} />)}
      </div>
    </div>;
}
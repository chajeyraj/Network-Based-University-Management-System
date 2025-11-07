import React, { useState } from 'react';
import { TrendingUpIcon, AwardIcon, TrendingDownIcon } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
export function StatisticsPage() {
  const [selectedModule, setSelectedModule] = useState('CS101 - Introduction to Programming');
  const markDistributionData = [{
    range: '90-100',
    students: 0
  }, {
    range: '80-89',
    students: 2
  }, {
    range: '70-79',
    students: 0
  }, {
    range: '60-69',
    students: 0
  }, {
    range: '50-59',
    students: 0
  }, {
    range: '0-49',
    students: 0
  }];
  const gradeDistributionData = [{
    name: 'A',
    value: 2
  }];
  const COLORS = ['#22c55e'];
  return <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Result Statistics
          </h2>
          <p className="text-gray-600 mt-1">
            Performance analytics for your modules
          </p>
        </div>
        <select className="border border-gray-300 rounded-md px-3 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500" value={selectedModule} onChange={e => setSelectedModule(e.target.value)}>
          <option>CS101 - Introduction to Programming</option>
          <option>CS201 - Object-Oriented Programming</option>
        </select>
      </div>
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            Average Mark
          </h3>
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-blue-600">86.5%</span>
            <TrendingUpIcon className="h-5 w-5 text-blue-600" />
          </div>
        </div>
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            Highest Mark
          </h3>
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-green-600">88%</span>
            <AwardIcon className="h-5 w-5 text-green-600" />
          </div>
        </div>
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            Lowest Mark
          </h3>
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-red-600">85%</span>
            <TrendingDownIcon className="h-5 w-5 text-red-600" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-base font-medium text-gray-800 mb-4">
            Mark Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={markDistributionData} margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5
            }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="range" />
                <YAxis />
                <Bar dataKey="students" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 text-center text-sm text-gray-500">Students</div>
        </div>
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-base font-medium text-gray-800 mb-4">
            Grade Distribution
          </h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={gradeDistributionData} cx="50%" cy="50%" innerRadius={0} outerRadius={80} fill="#8884d8" dataKey="value" label={({
                name,
                value
              }) => `${name}: ${value}`}>
                  {gradeDistributionData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>;
}
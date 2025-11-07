import React, { useState } from 'react';
import { PlusIcon, FileIcon } from 'lucide-react';
export function UploadResultsPage() {
  const [entryMode, setEntryMode] = useState('manual');
  const [selectedModule, setSelectedModule] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('Semester 1');
  const [academicYear, setAcademicYear] = useState('2025');
  const [results, setResults] = useState<any[]>([{
    studentId: '',
    studentName: '-',
    marks: 0,
    grade: 'F'
  }]);
  const calculateGrade = (marks: number) => {
    if (marks >= 90) return 'A+';
    if (marks >= 80) return 'A';
    if (marks >= 70) return 'B';
    if (marks >= 60) return 'C';
    if (marks >= 50) return 'D';
    return 'F';
  };
  const handleAddResult = () => {
    setResults([...results, {
      studentId: '',
      studentName: '-',
      marks: 0,
      grade: 'F'
    }]);
  };
  const handleRemoveResult = (index: number) => {
    const newResults = [...results];
    newResults.splice(index, 1);
    setResults(newResults);
  };
  const handleMarksChange = (index: number, value: string) => {
    const marks = parseInt(value) || 0;
    const newResults = [...results];
    newResults[index].marks = marks;
    newResults[index].grade = calculateGrade(marks);
    setResults(newResults);
  };
  return <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900">
        Upload Student Results
      </h2>
      <p className="text-gray-600 mt-1 mb-6">
        Enter marks manually or upload via CSV file
      </p>
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Module
          </label>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500" value={selectedModule} onChange={e => setSelectedModule(e.target.value)}>
            <option value="">Select module</option>
            <option value="CS101">CS101 - Introduction to Programming</option>
            <option value="CS201">CS201 - Object-Oriented Programming</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Semester
          </label>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500" value={selectedSemester} onChange={e => setSelectedSemester(e.target.value)}>
            <option value="Semester 1">Semester 1</option>
            <option value="Semester 2">Semester 2</option>
            <option value="Semester 3">Semester 3</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Academic Year
          </label>
          <input type="text" className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500" value={academicYear} onChange={e => setAcademicYear(e.target.value)} />
        </div>
      </div>
      <div className="mb-6">
        <div className="inline-flex rounded-md overflow-hidden border border-gray-300">
          <button className={`px-4 py-2 ${entryMode === 'manual' ? 'bg-gray-100 font-medium' : 'bg-white'}`} onClick={() => setEntryMode('manual')}>
            Manual Entry
          </button>
          <button className={`px-4 py-2 ${entryMode === 'csv' ? 'bg-gray-100 font-medium' : 'bg-white'}`} onClick={() => setEntryMode('csv')}>
            CSV Upload
          </button>
        </div>
      </div>
      {entryMode === 'manual' ? <>
          <div className="flex justify-between items-center mb-4">
            <p className="text-gray-700">Enter marks for each student</p>
            <button className="flex items-center gap-1 bg-black text-white rounded-md px-4 py-2" onClick={handleAddResult}>
              <PlusIcon className="h-4 w-4" />
              <span>Add Result</span>
            </button>
          </div>
          <div className="border border-gray-200 rounded-md overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">
                    Student ID
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">
                    Student Name
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">
                    Marks
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">
                    Grade
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {results.map((result, index) => <tr key={index} className="border-t border-gray-200">
                    <td className="px-4 py-3">
                      <select className="w-full border border-gray-300 rounded-md px-2 py-1 bg-gray-50 focus:outline-none">
                        <option value="">Select</option>
                        <option value="ST001">ST001</option>
                        <option value="ST002">ST002</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">{result.studentName}</td>
                    <td className="px-4 py-3">
                      <input type="number" className="w-full border border-gray-300 rounded-md px-2 py-1 bg-gray-50 focus:outline-none" value={result.marks} onChange={e => handleMarksChange(index, e.target.value)} min="0" max="100" />
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-md ${result.grade === 'F' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                        {result.grade}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="text-red-600 hover:text-red-800" onClick={() => handleRemoveResult(index)}>
                        Remove
                      </button>
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex justify-end">
            <button className="flex items-center gap-2 bg-black text-white rounded-md px-4 py-2">
              <FileIcon className="h-4 w-4" />
              <span>Submit Results</span>
            </button>
          </div>
        </> : <>
          <div className="border-2 border-dashed border-gray-300 rounded-md p-10 flex flex-col items-center justify-center">
            <FileIcon className="h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900">
              Upload CSV file with student results
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              CSV format: StudentID, Marks
            </p>
            <div className="mt-6 flex gap-4">
              <button className="border border-gray-300 rounded-md px-4 py-2 hover:bg-gray-50">
                Download Template
              </button>
              <button className="bg-black text-white rounded-md px-4 py-2">
                Choose File
              </button>
            </div>
          </div>
          <div className="mt-6">
            <div className="border border-gray-200 rounded-md overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">
                      Student ID
                    </th>
                    <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">
                      Marks
                    </th>
                    <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">
                      Grade
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-gray-200">
                    <td className="px-4 py-3">-</td>
                    <td className="px-4 py-3">0</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 rounded-md bg-red-100 text-red-800">
                        F
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button className="flex items-center gap-2 bg-black text-white rounded-md px-4 py-2">
              <FileIcon className="h-4 w-4" />
              <span>Submit Results</span>
            </button>
          </div>
        </>}
    </div>;
}
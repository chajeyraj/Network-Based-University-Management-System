import React from 'react';
// Mock data for the University Management System
export const students = [{
  id: 'ST001',
  name: 'John Doe',
  batch: 'Batch 2023',
  email: 'john.doe@university.edu'
}, {
  id: 'ST002',
  name: 'Jane Smith',
  batch: 'Batch 2023',
  email: 'jane.smith@university.edu'
}, {
  id: 'ST003',
  name: 'Bob Johnson',
  batch: 'Batch 2023',
  email: 'bob.johnson@university.edu'
}, {
  id: 'ST004',
  name: 'Alice Williams',
  batch: 'Batch 2023',
  email: 'alice.williams@university.edu'
}];
export const modules = [{
  code: 'CS101',
  title: 'Introduction to Programming',
  lecturer: 'Dr. Sarah Johnson',
  semester: 'Semester 1',
  credits: 4,
  description: 'Fundamental programming concepts using Java'
}, {
  code: 'CS201',
  title: 'Object-Oriented Programming',
  lecturer: 'Dr. Sarah Johnson',
  semester: 'Semester 3',
  credits: 3,
  description: 'Advanced OOP concepts and design patterns'
}];
export const results = [{
  studentId: 'ST001',
  moduleCode: 'CS101',
  marks: 88,
  grade: 'A'
}, {
  studentId: 'ST002',
  moduleCode: 'CS101',
  marks: 85,
  grade: 'A'
}, {
  studentId: 'ST003',
  moduleCode: 'CS201',
  marks: 92,
  grade: 'A'
}];
export const calculateGrade = (marks: number) => {
  if (marks >= 90) return 'A+';
  if (marks >= 80) return 'A';
  if (marks >= 70) return 'B';
  if (marks >= 60) return 'C';
  if (marks >= 50) return 'D';
  return 'F';
};
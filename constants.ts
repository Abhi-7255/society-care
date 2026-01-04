import { MaintenanceRequest, FinancialRecord, User, UserRole } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Michael Winn',
  role: UserRole.ADMIN,
  unit: 'Penthouse A',
  email: 'michael@hoa.com'
};

export const MAINTENANCE_REQUESTS: MaintenanceRequest[] = [
  { id: '1', title: 'Leaking Pipe in Lobby', status: 'IN_PROGRESS', date: '2023-10-25', priority: 'HIGH', description: 'Water dripping near the main elevator.' },
  { id: '2', title: 'Gym AC Broken', status: 'PENDING', date: '2023-10-26', priority: 'MEDIUM', description: 'AC unit in the cardio room is blowing warm air.' },
  { id: '3', title: 'Landscaping Cleanup', status: 'COMPLETED', date: '2023-10-20', priority: 'LOW', description: 'Routine trimming of hedges.' },
];

export const FINANCIAL_DATA: FinancialRecord[] = [
  { month: 'Jan', income: 45000, expenses: 32000, reserves: 120000 },
  { month: 'Feb', income: 46000, expenses: 34000, reserves: 132000 },
  { month: 'Mar', income: 45000, expenses: 31000, reserves: 146000 },
  { month: 'Apr', income: 47000, expenses: 40000, reserves: 153000 },
  { month: 'May', income: 48000, expenses: 33000, reserves: 168000 },
  { month: 'Jun', income: 48000, expenses: 35000, reserves: 181000 },
];

export const EMERGENCY_CONTACTS = [
  { type: 'Police', number: '911', name: 'Emergency Dispatch' },
  { type: 'Fire', number: '911', name: 'Fire Department' },
  { type: 'Building Manager', number: '555-0123', name: 'John Doe' },
  { type: 'Security Gate', number: '555-0199', name: 'Front Desk' },
  { type: 'Plumber', number: '555-0144', name: 'QuickFix Plumbing' },
  { type: 'Electrician', number: '555-0155', name: 'Sparky Electric' },
];

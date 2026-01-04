export enum UserRole {
  ADMIN = 'ADMIN',
  OWNER = 'OWNER',
  TENANT = 'TENANT',
  GUEST = 'GUEST'
}

export enum Pane {
  DASHBOARD = 'DASHBOARD',
  MAINTENANCE = 'MAINTENANCE',
  FINANCIAL = 'FINANCIAL',
  GOVERNANCE = 'GOVERNANCE',
  ORG = 'ORG',
  PUBLIC = 'PUBLIC',
  EMERGENCY = 'EMERGENCY',
  COMMUNICATION = 'COMMUNICATION',
  UTILITIES = 'UTILITIES',
  SECURITY = 'SECURITY',
  FAMILIAL = 'FAMILIAL',
  PROFILE = 'PROFILE'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  unit?: string;
  email: string;
}

export interface MaintenanceRequest {
  id: string;
  title: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  date: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface FinancialRecord {
  month: string;
  income: number;
  expenses: number;
  reserves: number;
}

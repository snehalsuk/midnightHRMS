
export enum AppView {
  LOGIN = 'LOGIN',
  ONBOARDING = 'ONBOARDING',
  DASHBOARD = 'DASHBOARD',
  LEAVES = 'LEAVES',
  ATTENDANCE = 'ATTENDANCE',
  TASKS = 'TASKS',
  PROFILE = 'PROFILE',
  HELP = 'HELP',
  PAYROLL = 'PAYROLL',
  PERFORMANCE = 'PERFORMANCE',
  DOCUMENTS = 'DOCUMENTS',
  RECRUITMENT = 'RECRUITMENT',
  EXIT = 'EXIT',
  GENERIC = 'GENERIC'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  department: string;
  designation?: string;
}

export interface OnboardingSlide {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

export interface LeaveRequest {
  id: string;
  type: string;
  startDate: string;
  endDate: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  reason: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Todo' | 'In Progress' | 'Completed';
  assignee: string;
}

export interface Payslip {
  name: string;
  posting_date: string;
  total_working_days: number;
  gross_pay: number;
  net_pay: number;
  status: string;
}

export interface Goal {
  id: string;
  title: string;
  weightage: number;
  progress: number;
  status: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

/**
 * @fileoverview Mock data for government office appointment system
 * @description Provides realistic test data for users, appointments, departments,
 * and analytics to support development and testing without a backend.
 */

import { User, ServiceAgent, Department, Appointment, DashboardStats } from '../types/appointment';

/** Mock user profile for testing */
export const mockUser: User = {
  id: '1',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@email.com',
  phone: '+1 (555) 123-4567',
  dateOfBirth: '1985-06-15'
};

/** Available government departments */
export const mockDepartments: Department[] = [
  {
    id: '1',
    name: 'Tax Services',
    description: 'Tax filing and consultation services',
    icon: 'Calculator'
  },
  {
    id: '2',
    name: 'Motor Vehicle Services',
    description: 'License renewals and vehicle registration',
    icon: 'Car'
  },
  {
    id: '3',
    name: 'Social Services',
    description: 'Benefits and assistance programs',
    icon: 'Users'
  },
  {
    id: '4',
    name: 'Permits & Licensing',
    description: 'Business permits and professional licenses',
    icon: 'FileText'
  },
  {
    id: '5',
    name: 'General Services',
    description: 'General government office services',
    icon: 'Building'
  }
];

/** Available service agents/staff members */
export const mockServiceAgents: ServiceAgent[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    specialization: 'Tax Specialist',
    department: 'Tax Services',
    isAvailable: true
  },
  {
    id: '2',
    name: 'Michael Chen',
    specialization: 'DMV Clerk',
    department: 'Motor Vehicle Services',
    isAvailable: true
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    specialization: 'Benefits Coordinator',
    department: 'Social Services',
    isAvailable: false
  },
  {
    id: '4',
    name: 'David Kim',
    specialization: 'Licensing Officer',
    department: 'Permits & Licensing',
    isAvailable: true
  }
];

/** Sample appointment records */
export const mockAppointments: Appointment[] = [
  {
    id: '1',
    userId: '1',
    agentId: '1',
    departmentId: '1',
    parishId: '1',
    branchId: '1',
    date: '2024-01-15',
    time: '10:00 AM',
    status: 'scheduled',
    type: 'Tax Consultation',
    queuePosition: 3,
    estimatedWaitTime: 25
  },
  {
    id: '2',
    userId: '1',
    agentId: '2',
    departmentId: '2',
    parishId: '2',
    branchId: '4',
    date: '2024-01-20',
    time: '2:30 PM',
    status: 'scheduled',
    type: 'License Renewal'
  },
  {
    id: '3',
    userId: '1',
    agentId: '4',
    departmentId: '4',
    parishId: '1',
    branchId: '2',
    date: '2024-01-10',
    time: '9:00 AM',
    status: 'completed',
    type: 'Business Permit'
  }
];

/** Dashboard statistics summary */
export const mockDashboardStats: DashboardStats = {
  upcomingAppointments: 2,
  completedAppointments: 5,
  currentQueuePosition: 3,
  nextAppointmentDate: '2024-01-15'
};

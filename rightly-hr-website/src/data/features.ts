export interface FeatureCategory {
  name: string
  features: string[]
}

export const featureCategories: FeatureCategory[] = [
  {
    name: 'HR Automation',
    features: ['Automated workflows', 'Approval management', 'Notifications', 'Policy validation'],
  },
  {
    name: 'Employee Experience',
    features: ['Employee self-service', 'Manager self-service', 'Employee portal'],
  },
  {
    name: 'Workforce Management',
    features: ['Attendance', 'Leave', 'Timesheet', 'WFH', 'Comp-Off'],
  },
  {
    name: 'Talent Management',
    features: ['Recruitment', 'Onboarding', 'Performance', 'Appraisal'],
  },
  {
    name: 'Analytics',
    features: ['Dashboards', 'Reports', 'Custom reports', 'Workforce insights'],
  },
  {
    name: 'Security',
    features: ['Authentication', 'Authorization', 'Roles & permissions', 'Audit tracking'],
  },
]

export const employeeSelfService = [
  'View profile',
  'Update permitted information',
  'Apply leave',
  'Request WFH',
  'Submit timesheets',
  'View attendance',
  'View leave balance',
  'View documents',
  'View approvals',
  'View appraisal information',
  'Submit regularization requests',
]

export const managerSelfService = [
  'View team members',
  'View team attendance',
  'Approve leave',
  'Approve WFH',
  'Approve timesheets',
  'Approve regularization',
  'Review performance',
  'Approve onboarding requests',
  'Manage employee requests',
]

export const approvalTypes = [
  { type: 'Leave Approval', employee: 'Sarah Johnson', date: 'Aug 10, 2026', status: 'Pending' },
  { type: 'WFH Request', employee: 'Michael Chen', date: 'Aug 11, 2026', status: 'Pending' },
  { type: 'Timesheet', employee: 'Emily Davis', date: 'Aug 9, 2026', status: 'Pending' },
  { type: 'Onboarding', employee: 'James Wilson', date: 'Aug 8, 2026', status: 'Pending' },
]

export const roles = [
  'Super Admin',
  'HR Admin',
  'HR Manager',
  'Manager',
  'Employee',
  'Recruiter',
  'Finance',
  'Approver',
]

export const securityFeatures = [
  'Role-based access control',
  'Authentication & authorization',
  'Secure APIs',
  'Data protection',
  'User permissions',
  'Audit tracking',
  'Secure document access',
  'Approval controls',
  'Employee data privacy',
]

export const availableIntegrations = ['Email', 'Authentication', 'Identity management']
export const futureIntegrations = ['ATS', 'Payroll systems', 'AI Services', 'Third-party HR systems']

export const demoModules = [
  'Employee Management',
  'Recruitment',
  'Onboarding',
  'Attendance',
  'Leave',
  'Timesheet',
  'Performance',
  'Appraisal',
  'Asset Management',
  'Offboarding',
  'Reports & Analytics',
  'AI Features',
]

export const companySizes = [
  '1-50 employees',
  '51-200 employees',
  '201-500 employees',
  '501-1000 employees',
  '1000+ employees',
]

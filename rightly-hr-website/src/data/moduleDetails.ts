import { modules, type Module } from './modules'

export interface ModuleExtras {
  overview: string
  benefits: string[]
  stats: { label: string; value: string }[]
  useCases: string[]
}

const extras: Record<string, ModuleExtras> = {
  'employee-management': {
    overview: 'Employee Management is the foundation of Rightly HR. Maintain complete employee profiles with personal, employment, and organizational data in one secure, searchable repository that grows with every stage of the employee journey.',
    benefits: ['Single source of truth for all employee data', 'Instant search and filtering across the workforce', 'Complete employment history and document linkage', 'Role-based access to sensitive employee information'],
    stats: [{ label: 'Data Fields', value: '50+' }, { label: 'Search Speed', value: '<1s' }, { label: 'Audit Trail', value: '100%' }],
    useCases: ['HR teams maintaining employee master records', 'Managers viewing team member profiles', 'Employees updating permitted personal information'],
  },
  'organization-management': {
    overview: 'Structure your organization with flexible hierarchy management. Configure business units, departments, designations, locations, and reporting relationships that mirror your real-world organization.',
    benefits: ['Flexible org structure configuration', 'Multi-location and sub-location support', 'Clear reporting hierarchy visualization', 'Centralized company policy management'],
    stats: [{ label: 'Hierarchy Levels', value: 'Unlimited' }, { label: 'Locations', value: 'Multi' }, { label: 'Setup Time', value: 'Minutes' }],
    useCases: ['Setting up new business units or departments', 'Managing multi-location organizations', 'Defining reporting structures and designations'],
  },
  recruitment: {
    overview: 'Streamline your entire hiring pipeline from job requisition to offer acceptance. Rightly HR ATS helps recruitment teams manage candidates, schedule interviews, and track every stage of the hiring process.',
    benefits: ['End-to-end recruitment lifecycle tracking', 'Centralized candidate profiles and resumes', 'Interview scheduling and feedback collection', 'Pipeline visibility with stage-wise analytics'],
    stats: [{ label: 'Pipeline Stages', value: '8+' }, { label: 'Time Saved', value: '40%' }, { label: 'Offer Tracking', value: 'Real-time' }],
    useCases: ['Posting jobs and managing applications', 'Screening and interviewing candidates', 'Managing offers and handoff to onboarding'],
  },
  onboarding: {
    overview: 'Create exceptional first-day experiences with automated onboarding workflows. Collect documents, generate letters, run approval chains, and provision employee accounts—all from one streamlined process.',
    benefits: ['Automated document collection and verification', 'Digital offer and appointment letters', 'Step-by-step onboarding checklists', 'Real-time onboarding status tracking'],
    stats: [{ label: 'Onboarding Time', value: '-60%' }, { label: 'Checklist Items', value: 'Custom' }, { label: 'Approval Steps', value: 'Automated' }],
    useCases: ['Welcoming new hires with structured onboarding', 'Collecting joining documents digitally', 'Provisioning accounts and access on day one'],
  },
  attendance: {
    overview: 'Track daily attendance with check-in/check-out, working hours calculation, and regularization workflows. Give managers visibility into team attendance patterns and approve exceptions effortlessly.',
    benefits: ['Accurate daily attendance tracking', 'Late login and early logout detection', 'Attendance regularization with approvals', 'Comprehensive attendance history and reports'],
    stats: [{ label: 'Accuracy', value: '99.9%' }, { label: 'Regularization', value: '1-Click' }, { label: 'Reports', value: 'Instant' }],
    useCases: ['Daily workforce attendance monitoring', 'Managing attendance exceptions and regularization', 'Generating monthly attendance reports'],
  },
  timesheet: {
    overview: 'Enable project-wise time tracking with weekly timesheets, manager approvals, and resubmission workflows. Perfect for organizations that bill by the hour or track project utilization.',
    benefits: ['Project and task-wise hour logging', 'Structured submission and approval flow', 'Rejection with resubmission support', 'Historical timesheet analytics'],
    stats: [{ label: 'Projects', value: 'Unlimited' }, { label: 'Approval Flow', value: '2-Step' }, { label: 'Export', value: 'Yes' }],
    useCases: ['Consulting firms tracking billable hours', 'Project teams logging daily work', 'Managers reviewing team utilization'],
  },
  leave: {
    overview: 'Simplify leave management with configurable policies, balance tracking, and automated validation. Employees apply for leave in seconds; managers approve with full context on balances and overlaps.',
    benefits: ['Configurable leave categories and policies', 'Real-time leave balance visibility', 'Overlap and policy validation', 'Integrated holiday calendar'],
    stats: [{ label: 'Leave Types', value: 'Custom' }, { label: 'Validation', value: 'Auto' }, { label: 'Approval Time', value: '-70%' }],
    useCases: ['Employees applying for planned or sick leave', 'Managers reviewing team leave calendars', 'HR configuring leave policies and holidays'],
  },
  wfh: {
    overview: 'Manage remote work requests with policy-aware validation, manager approvals, and complete audit history. Keep hybrid teams organized with structured WFH workflows.',
    benefits: ['Simple WFH request with date selection', 'Policy-based automatic validation', 'Manager approval with history tracking', 'WFH utilization reports for HR'],
    stats: [{ label: 'Request Time', value: '<30s' }, { label: 'Policy Check', value: 'Auto' }, { label: 'History', value: 'Full' }],
    useCases: ['Hybrid teams requesting work-from-home days', 'Managers approving remote work schedules', 'HR tracking WFH policy compliance'],
  },
  'comp-off': {
    overview: 'Track compensatory off earned from extra working days or hours. Manage balances, expiry dates, and approval workflows to ensure fair compensation for additional effort.',
    benefits: ['Automatic comp-off balance tracking', 'Expiry date management and alerts', 'Structured approval workflow', 'Complete comp-off history audit'],
    stats: [{ label: 'Balance Tracking', value: 'Real-time' }, { label: 'Expiry Alerts', value: 'Auto' }, { label: 'Approvals', value: 'Streamlined' }],
    useCases: ['Employees claiming comp-off after extra work', 'Managers approving compensatory leave', 'HR monitoring comp-off liabilities'],
  },
  compensation: {
    overview: 'Securely manage salary structures, compensation history, and revision records. Built as Compensation Management with payroll integration readiness for future expansion.',
    benefits: ['Secure salary and component management', 'Complete compensation revision history', 'Increment tracking with effective dates', 'Compensation reports for finance teams'],
    stats: [{ label: 'Components', value: 'Flexible' }, { label: 'History', value: 'Complete' }, { label: 'Integration', value: 'Ready' }],
    useCases: ['HR maintaining employee salary records', 'Finance reviewing compensation reports', 'Tracking increment and revision history'],
  },
  performance: {
    overview: 'Drive organizational excellence with structured performance cycles, goal setting, KPI tracking, and multi-level reviews. Enable continuous feedback between employees and managers.',
    benefits: ['Structured performance review cycles', 'Goal and KPI tracking with progress visibility', 'Self and manager assessment workflows', 'Performance history and trend analysis'],
    stats: [{ label: 'Review Cycles', value: 'Flexible' }, { label: 'Goal Tracking', value: 'Real-time' }, { label: 'Feedback', value: '360°' }],
    useCases: ['Running quarterly or annual performance reviews', 'Setting and tracking employee goals', 'Managers providing structured feedback'],
  },
  appraisal: {
    overview: 'Connect performance outcomes to compensation with appraisal cycles, eligibility rules, increment calculations, and promotion workflows—all with digital letter generation.',
    benefits: ['Performance-linked appraisal cycles', 'Configurable eligibility criteria', 'Increment and promotion workflows', 'Digital appraisal and promotion letters'],
    stats: [{ label: 'Cycle Config', value: 'Custom' }, { label: 'Letters', value: 'Digital' }, { label: 'Approvals', value: 'Multi-level' }],
    useCases: ['Annual appraisal and increment processing', 'Managing promotion nominations', 'Generating appraisal letters automatically'],
  },
  documents: {
    overview: 'Centralize all employee-related documents in a secure, categorized repository. From offer letters to experience certificates, every document is accessible to authorized users with full audit trails.',
    benefits: ['Categorized document storage', 'Secure role-based document access', 'Offer, appointment, and exit letter management', 'Complete document version history'],
    stats: [{ label: 'Categories', value: 'Custom' }, { label: 'Access Control', value: 'RBAC' }, { label: 'Storage', value: 'Secure' }],
    useCases: ['Storing and retrieving employee documents', 'Generating and distributing HR letters', 'Audit-ready document access tracking'],
  },
  assets: {
    overview: 'Track company assets from allocation to return. Manage laptops, mobiles, ID cards, and accessories assigned to employees with full lifecycle visibility.',
    benefits: ['Complete asset master registry', 'Employee-wise asset assignment tracking', 'Return and status management', 'Asset utilization and audit reports'],
    stats: [{ label: 'Asset Types', value: 'Flexible' }, { label: 'Tracking', value: 'Lifecycle' }, { label: 'Returns', value: 'Tracked' }],
    useCases: ['IT teams allocating equipment to new hires', 'Tracking asset returns during offboarding', 'Auditing company asset inventory'],
  },
  'no-due': {
    overview: 'Ensure smooth employee exits with department-wise clearance workflows. Finance, IT, HR, and asset teams each confirm clearance before final no-due confirmation.',
    benefits: ['Multi-department clearance tracking', 'Structured approval per department', 'Real-time clearance status visibility', 'Automated no-due confirmation process'],
    stats: [{ label: 'Departments', value: '4+' }, { label: 'Status', value: 'Live' }, { label: 'Delays', value: '-50%' }],
    useCases: ['Managing exit clearance across departments', 'Tracking pending clearances before final exit', 'Ensuring asset and finance clearance completion'],
  },
  offboarding: {
    overview: 'Manage the complete separation journey from resignation submission through notice period, exit interview, clearance, and final documentation including relieving and experience letters.',
    benefits: ['Structured resignation and exit workflow', 'Notice period tracking and management', 'Exit interview scheduling and records', 'Automated relieving and experience letters'],
    stats: [{ label: 'Exit Steps', value: '6+' }, { label: 'Letters', value: 'Auto' }, { label: 'Clearance', value: 'Integrated' }],
    useCases: ['Processing employee resignations', 'Managing notice period and exit interviews', 'Completing separation with all documentation'],
  },
  reports: {
    overview: 'Transform raw HR data into actionable insights with pre-built and custom reports. Dashboards and analytics help leadership understand workforce trends and make data-driven decisions.',
    benefits: ['Pre-built reports across all HR modules', 'Custom report builder for ad-hoc analysis', 'Visual dashboards with trend charts', 'Export capabilities for further analysis'],
    stats: [{ label: 'Report Types', value: '20+' }, { label: 'Dashboards', value: 'Live' }, { label: 'Export', value: 'Multiple' }],
    useCases: ['HR generating monthly workforce reports', 'Leadership reviewing hiring and attrition trends', 'Finance pulling compensation summaries'],
  },
  ai: {
    overview: 'Enhance HR decision-making with AI-assisted capabilities for recruitment screening, resume analysis, workforce insights, and intelligent recommendations—without replacing human judgment.',
    benefits: ['AI-assisted candidate screening and ranking', 'Automated resume parsing and analysis', 'Intelligent workforce trend insights', 'Natural language HR data queries'],
    stats: [{ label: 'Screening', value: 'AI-Assisted' }, { label: 'Insights', value: 'Smart' }, { label: 'Decisions', value: 'Faster' }],
    useCases: ['Recruiters screening large applicant pools', 'HR analyzing workforce patterns', 'Getting AI-powered HR recommendations'],
  },
}

export function getModuleById(id: string): (Module & ModuleExtras) | undefined {
  const mod = modules.find((m) => m.id === id)
  if (!mod) return undefined
  const extra = extras[id]
  if (!extra) return { ...mod, overview: mod.description, benefits: [], stats: [], useCases: [] }
  return { ...mod, ...extra }
}

export function getRelatedModules(id: string, limit = 3): Module[] {
  const current = modules.find((m) => m.id === id)
  if (!current) return []
  return modules.filter((m) => m.category === current.category && m.id !== id).slice(0, limit)
}

export function parseWorkflow(workflow?: string): string[] {
  if (!workflow) return []
  return workflow.split('→').map((s) => s.trim())
}

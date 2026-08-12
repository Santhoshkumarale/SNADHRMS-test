export const mobileAppStats = [
  { value: '24/7', label: 'HR Access' },
  { value: '1-Tap', label: 'Check-In' },
  { value: 'Real-time', label: 'Approvals' },
  { value: 'Secure', label: 'Biometric Login' },
]

export const employeeAppFeatures = [
  { title: 'Attendance Check-In', desc: 'Mark daily attendance with GPS-aware check-in and check-out from your phone.' },
  { title: 'Leave & WFH Requests', desc: 'Apply for leave or work-from-home in seconds with live balance visibility.' },
  { title: 'Timesheets on the Go', desc: 'Log project hours and submit weekly timesheets from anywhere.' },
  { title: 'Profile & Documents', desc: 'View payslips, HR letters, and update permitted profile details securely.' },
  { title: 'Approval Tracking', desc: 'Track request status and get instant push notifications on updates.' },
  { title: 'Holiday Calendar', desc: 'See company holidays and team leave at a glance.' },
]

export const managerAppFeatures = [
  { title: 'Team Dashboard', desc: 'Monitor team attendance, leave, and pending actions in one view.' },
  { title: 'One-Tap Approvals', desc: 'Approve or reject leave, WFH, timesheets, and regularization requests.' },
  { title: 'Team Availability', desc: 'Plan workloads with real-time visibility into who is in, out, or remote.' },
  { title: 'Performance Reviews', desc: 'Complete review tasks and provide feedback without opening a laptop.' },
  { title: 'Onboarding Tasks', desc: 'Track and approve new hire onboarding steps on the move.' },
  { title: 'Push Alerts', desc: 'Never miss a critical approval with smart mobile notifications.' },
]

export const mobileScreens = [
  {
    id: 'home',
    title: 'Dashboard',
    greeting: 'Good morning, Sarah',
    cards: [
      { label: 'On Leave Today', value: '3', color: 'from-amber-500 to-orange-400' },
      { label: 'Pending Approvals', value: '5', color: 'from-violet-500 to-fuchsia-400' },
    ],
    rows: ['Attendance checked in · 9:02 AM', 'Leave balance · 12 days', '2 approvals need action'],
  },
  {
    id: 'leave',
    title: 'Apply Leave',
    greeting: 'Casual Leave',
    cards: [
      { label: 'Balance', value: '8', color: 'from-blue-500 to-cyan-400' },
      { label: 'Selected', value: '2d', color: 'from-emerald-500 to-teal-400' },
    ],
    rows: ['Aug 14 – Aug 15', 'Reason · Personal', 'Manager · Michael Chen'],
  },
  {
    id: 'approvals',
    title: 'Approvals',
    greeting: '3 pending requests',
    cards: [
      { label: 'Leave', value: '2', color: 'from-rose-500 to-pink-400' },
      { label: 'WFH', value: '1', color: 'from-indigo-500 to-violet-400' },
    ],
    rows: ['Emily · Leave · Aug 18-19', 'James · WFH · Aug 12', 'Tap to approve or reject'],
  },
]

export const mobileHighlights = [
  'Native iOS & Android apps',
  'Biometric & secure login',
  'Offline-friendly key views',
  'Push notifications',
  'Same data as web HRMS',
  'Role-based mobile access',
]

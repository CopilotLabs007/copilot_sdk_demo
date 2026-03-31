export const employeeRecord = {
  id: "E1024",
  name: "Aarav Sharma",
  title: "Senior Product Analyst",
  department: "Digital Platforms",
  manager: "Neha Iyer",
  location: "Bengaluru",
  leaveBalance: {
    vacationDays: 12,
    sickDaysRemaining: 5,
    casualDaysRemaining: 3,
  },
  leaveUsedThisYear: {
    vacationDays: 6,
    sickDays: 2,
    casualDays: 1,
  },
  attendance: {
    presentDays: 58,
    wfhDays: 19,
    officeDays: 39,
    attendanceRegularizedPending: 1,
  },
  payroll: {
    monthlyGross: "INR 145,000",
    monthlyNet: "INR 112,400",
    nextPayslipDate: "April 30, 2026",
  },
};

export const policies = {
  wfh: {
    title: "Work From Home Policy",
    summary:
      "Employees may work from home up to 3 days per week with manager approval. Team anchor days are Tuesday and Thursday. Employees must be reachable during core hours from 10 AM to 4 PM.",
  },
  leave: {
    title: "Leave Policy",
    summary:
      "Annual leave is split into vacation, sick, and casual leave. Leave requests should be submitted in the HR portal at least 2 working days in advance when possible.",
  },
  expenses: {
    title: "Expense Reimbursement Policy",
    summary:
      "Travel and work-related expenses must be submitted within 30 days with receipts attached. Manager approval is required before finance reimbursement is processed.",
  },
  attendance: {
    title: "Attendance Policy",
    summary:
      "Employees are expected to mark attendance daily in the HR portal. Missed punches can be regularized within 2 working days with manager approval.",
  },
  promotion: {
    title: "Promotion Policy",
    summary:
      "Promotion reviews happen during the annual performance cycle. Recommendations are based on business impact, role readiness, and manager calibration.",
  },
  payroll: {
    title: "Payroll Policy",
    summary:
      "Monthly payroll is processed at month end. Payslips are published in the employee portal on the last working day of each month.",
  },
};

export const benefits = [
  "Comprehensive medical insurance for employee and dependents",
  "Annual wellness allowance of INR 25,000",
  "Learning budget of INR 40,000 per year",
  "Employee assistance and mental wellness support",
];

export const upcomingHolidays = [
  "May 1 - Labour Day",
  "August 15 - Independence Day",
  "October 2 - Gandhi Jayanti",
  "December 25 - Christmas Day",
];

export const sampleQuestions = [
  "How many leave days do I have?",
  "What is the company policy on WFH?",
  "Who is my manager?",
  "What benefits do I have?",
  "What holidays are coming up?",
  "How do I submit expenses?",
  "When will I get my payslip?",
  "What is my attendance status?",
  "What is the promotion policy?",
];
import { AppView } from "../../types";

export interface NavTab {
  label: string;
  doctype: string;
  view?: AppView; // For custom views like Dashboard
}

export interface NavSubMenu {
  label: string;
  icon?: string;
  tabs: NavTab[];
}

export interface NavMenu {
  label: string;
  icon: string;
  submenus: NavSubMenu[];
}

export const navigationConfig: NavMenu[] = [
  {
    label: "Recruitment",
    icon: "user-plus",
    submenus: [
      {
        label: "Hiring",
        tabs: [
          { label: "Employee Referrals", doctype: "Employee Referral" },
          { label: "Interview Schedules", doctype: "Interview Schedule" },
          { label: "Offer Letter", doctype: "Job Offer" },
          { label: "Appointment Letter", doctype: "Appointment Letter" },
        ],
      },
      {
        label: "Employees",
        tabs: [
          { label: "Staffing Plans", doctype: "Staffing Plan" },
          { label: "Job Requisitions", doctype: "Job Requisition" },
          { label: "Job Openings", doctype: "Job Opening" },
          { label: "Job Applicants", doctype: "Job Applicant" },
        ],
      },
      {
        label: "Job and Planning",
        tabs: [
          { label: "Employee List", doctype: "Employee" },
        ],
      },
    ],
  },
  {
    label: "Lifecycle",
    icon: "user-clock",
    submenus: [
      {
        label: "Lifecycle",
        tabs: [
          { label: "Onboardings", doctype: "Employee Onboarding" },
          { label: "Transfers", doctype: "Employee Transfer" },
          { label: "Employee Promotions", doctype: "Employee Promotion" },
          { label: "Exit Interviews", doctype: "Exit Interview" },
          { label: "Employee Grievances", doctype: "Employee Grievance" },
          { label: "Employee Resignations", doctype: "Employee Separation" },
          { label: "Employee Separations", doctype: "Employee Separation" },
        ],
      },
    ],
  },
  {
    label: "Leave Management",
    icon: "calendar-alt",
    submenus: [
      {
        label: "Leave Management",
        tabs: [
          { label: "Leave Period List", doctype: "Leave Period" },
          { label: "Holiday Lists", doctype: "Holiday List" },
          { label: "Leave Policy List", doctype: "Leave Policy" },
          { label: "Leave Allocations", doctype: "Leave Allocation" },
          { label: "Leave Policy Assignments", doctype: "Leave Policy Assignment" },
          { label: "Bulk Leave Policy Assignment", doctype: "Leave Policy Assignment" },
          { label: "Leave Encashments", doctype: "Leave Encashment" },
          { label: "Leave Block", doctype: "Leave Block List" },
        ],
      },
      {
        label: "Leave",
        tabs: [
          { label: "Leave Calendar", doctype: "Leave Application" },
          { label: "Leave Request", doctype: "Leave Application" },
          { label: "Compensatory Leave", doctype: "Compensatory Leave Request" },
        ],
      },
    ],
  },
  {
    label: "Attendance & Shift",
    icon: "clock",
    submenus: [
      {
        label: "Shift",
        tabs: [
          { label: "Shift Management", doctype: "Shift Type" },
          { label: "Bulk Shift Assignments", doctype: "Shift Assignment" },
          { label: "Shift Requests", doctype: "Shift Request" },
          { label: "Schedule", doctype: "Shift Assignment" },
          { label: "Schedule Assignment", doctype: "Shift Assignment" },
        ],
      },
      {
        label: "Attendance List",
        tabs: [
          { label: "Attendance Summary", doctype: "Attendance" },
          { label: "Attendance Requests", doctype: "Attendance Request" },
          { label: "Employee Check in", doctype: "Employee Checkin" },
        ],
      },
    ],
  },
];

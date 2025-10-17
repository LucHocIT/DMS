import React from 'react';

export enum Status {
  Active = 'Active',
  InProgress = 'In Progress',
  Issue = 'Issue',
  Pending = 'Pending',
  Approved = 'Approved',
  Rejected = 'Rejected',
}

export interface KPI {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
}

export interface StaffMember {
  id: number;
  name: string;
  lastSeen: string;
  location: string;
  status: Status;
  avatar: string;
}

export interface CustomerVisit {
  id: number;
  staffName: string;
  customerName: string;
  distributor: string;
  visitTime: string;
  status: Status;
}

export interface SubmittedPhoto {
  id: number;
  imageUrl: string;
  staffName: string;
  customerName: string;
  timestamp: string;
}

export interface ReportedIssue {
  id: number;
  issue: string;
  staffName: string;
  customerName: string;
  timestamp: string;
  status: 'Open' | 'Resolved';
}

// Customer & Distributor Module Types
export type CustomerStatus = Status.Pending | Status.Approved | Status.Rejected;

export interface Photo {
  id: number;
  url: string;
  type: 'Front' | 'Signage' | 'Display' | 'Office' | 'Warehouse' | 'Legal';
  description: string;
}

export interface PendingCustomer {
  id: number;
  code: string;
  name: string;
  ownerRep: string;
  createdDate: string;
  area: string;
  status: CustomerStatus;
  phone: string;
  email: string;
  address: string;
  gps: { lat: number; lng: number };
  photos: Photo[];
}

export interface PendingDistributor {
  id: number;
  code: string;
  name: string;
  ownerRep: string;
  createdDate: string;
  area: string;
  status: CustomerStatus;
  taxId: string;
  license: string;
  representative: string;
  address: string;
  gps: { lat: number; lng: number };
  evidencePhotos: Photo[];
}


// Route Management Module Types
export interface RouteCustomer {
    id: number;
    code: string;
    name: string;
    address: string;
    owner: string;
    orderIndex: number;
    location: { lat: number; lng: number };
}

export interface SalesRoute {
    id: string;
    name: string;
    staffAssigned: string;
    totalCustomers: number;
    frequency: 'Weekly' | 'Bi-weekly' | 'Monthly';
    lastUpdated: string;
    area: string;
    visitDay: 'Thứ 2' | 'Thứ 3' | 'Thứ 4' | 'Thứ 5' | 'Thứ 6' | 'Thứ 7';
    status: 'Active' | 'Locked';
    customers: RouteCustomer[];
}

export interface RouteKPI {
    title: string;
    value: string;
}

// Staff Monitoring Module Types
export type StaffMonitorStatus = 'Active' | 'Idle' | 'Not Checked-in';

export interface MonitorStaffSummary {
  id: number;
  name: string;
  avatar: string;
  route: string;
  checkIn: string | null;
  checkOut: string | null;
  customersVisited: number;
  totalCustomers: number;
  kpiPercentage: number;
  location: { lat: number, lng: number };
  status: StaffMonitorStatus;
  area: string;
  lastUpdate: string;
}

export interface MonitorPhoto {
  id: number;
  url: string;
  type: 'Storefront' | 'Display' | 'Signage';
  description: string;
  staffName: string;
  customerName: string;
  timestamp: string;
}

export interface MonitorVisit {
  id: number;
  staffName: string;
  staffAvatar: string;
  customerName: string;
  customerCode: string;
  customerAddress: string;
  checkInTime: string;
  checkOutTime: string;
  duration: string;
  hasOrder: boolean;
  isOnRoute: boolean;
  orderAmount: number | null;
  photos: MonitorPhoto[];
}

export type IssueStatus = 'New' | 'In-progress' | 'Closed';

export interface MonitorIssue {
  id: string;
  staffName: string;
  area: string;
  description: string;
  timestamp: string;
  status: IssueStatus;
  photoUrl?: string;
  location?: { lat: number, lng: number };
}


export interface ProfileKPI {
    label: string;
    value: string;
    icon: React.ReactNode;
}

export interface UserProfile {
    fullName: string;
    position: string;
    role: string;
    employeeCode: string;
    region: string;
    gender: 'Nam' | 'Nữ' | 'Khác';
    dob: string;
    phone: string;
    workEmail: string;
    personalEmail: string;
    department: string;
    level: string;
    address: {
        province: string;
        district: string;
        ward: string;
        street: string;
    };
    status: 'Active' | 'Locked' | 'Updating';
    avatarUrl: string;
}

// Reporting Module Types
export interface SparklineData {
    name: string;
    value: number;
}

export interface PortalKPI {
    title: string;
    value: string;
    trend: string;
    data: SparklineData[];
}

export interface KpiSummaryData {
    id: number;
    staff: {
        name: string;
        avatar: string;
    };
    sales: number;
    newCustomers: number;
    orders: number;
    visits: number;
    revenue: number;
    target: number;
    kpis: { label: string; value: number }[];
}

export interface SalesReportData {
    id: number;
    staff: string;
    orders: number;
    revenue: number;
    quantity: number;
    avgOrderValue: number;
}

export interface CoverageReportData {
    id: number;
    staff: string;
    customersVisited: number;
    withOrders: number;
}

// --- New Dashboard Types ---
export interface DashboardKpi {
    id: string;
    title: string;
    value: string;
    change: string;
    changeType: 'increase' | 'decrease';
    sparklineData: SparklineData[];
    progress?: number; // Optional progress for circular chart
}

export interface DashboardStaffActivity {
    id: number;
    name: string;
    area: string;
    checkIn: string | null;
    route: string;
    kpi: number;
    avatar: string;
    status: Status;
    location: { lat: number; lng: number };
}

export type DashboardAlertSeverity = 'urgent' | 'attention' | 'ok';

export interface DashboardAlert {
    id: string;
    severity: DashboardAlertSeverity;
    message: string;
    timestamp: string;
    details: string;
}

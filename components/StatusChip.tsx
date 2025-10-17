import React from 'react';
import { Status } from '../types';

interface StatusChipProps {
  status: `${Status}` | 'Open' | 'Resolved' | 'Locked' | 'Idle' | 'Not Checked-in' | 'New' | 'In-progress' | 'Closed';
}

const StatusChip: React.FC<StatusChipProps> = ({ status }) => {
  const statusStyles: { [key: string]: string } = {
    // General
    [Status.Active]: 'bg-green-100 text-status-green',
    [Status.InProgress]: 'bg-yellow-100 text-status-yellow',
    [Status.Issue]: 'bg-red-100 text-status-red',
    // Customer Approval
    [Status.Pending]: 'bg-yellow-100 text-status-yellow',
    [Status.Approved]: 'bg-green-100 text-status-green',
    [Status.Rejected]: 'bg-red-100 text-status-red',
    // Issues
    'Open': 'bg-red-100 text-status-red',
    'Resolved': 'bg-blue-100 text-blue-800',
    'New': 'bg-blue-100 text-blue-800',
    'In-progress': 'bg-yellow-100 text-status-yellow',
    'Closed': 'bg-gray-200 text-gray-700',
    // Routes
    'Locked': 'bg-gray-200 text-gray-800',
    // Staff Monitoring
    'Idle': 'bg-yellow-100 text-status-yellow',
    'Not Checked-in': 'bg-red-100 text-status-red',
  };

  return (
    <span
      className={`px-3 py-1 text-xs font-semibold rounded-full ${
        statusStyles[status] || 'bg-gray-100 text-gray-800'
      }`}
    >
      {status}
    </span>
  );
};

export default StatusChip;
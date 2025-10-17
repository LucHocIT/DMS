import React, { useState } from 'react';
import Card from '../../components/Card';
import { MOCK_MONITOR_ISSUES } from '../../constants';
import { MonitorIssue, IssueStatus } from '../../types';
import StatusChip from '../../components/StatusChip';
import IssueResponseModal from '../../components/modals/IssueResponseModal';
import Toast from '../../components/Toast';

const ITEMS_PER_PAGE = 10;

const IssueMonitorPage: React.FC = () => {
    const [issues, setIssues] = useState(MOCK_MONITOR_ISSUES);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedIssue, setSelectedIssue] = useState<MonitorIssue | null>(null);
    const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({ show: false, message: '', type: 'success' });
    
    const paginatedIssues = issues.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
    const totalPages = Math.ceil(issues.length / ITEMS_PER_PAGE);
    
    const isOverdue = (timestamp: string) => {
        const issueDate = new Date(timestamp.split(' ')[1].split('/').reverse().join('-') + 'T' + timestamp.split(' ')[0]);
        const now = new Date();
        const diffHours = (now.getTime() - issueDate.getTime()) / (1000 * 60 * 60);
        return diffHours > 24;
    };
    
    const handleRespond = (issueId: string, response: string, newStatus: IssueStatus) => {
        setIssues(prev => prev.map(issue => 
            issue.id === issueId ? { ...issue, status: newStatus } : issue
        ));
        console.log(`Response for ${issueId}: ${response}. New status: ${newStatus}`);
        setToast({ show: true, message: `Đã cập nhật sự cố ${issueId}`, type: 'success' });
    };

    return (
        <>
            <Card title="Quản lý sự cố" actions={
                 <div className="flex items-center gap-2">
                    <select className="rounded-md border-gray-300 shadow-sm sm:text-sm">
                        <option>Trạng thái: Tất cả</option>
                        <option>New</option>
                        <option>In-progress</option>
                        <option>Closed</option>
                    </select>
                </div>
            }>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-light-gray">
                            <tr>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">ID</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Mô tả</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Nhân viên</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Thời gian</th>
                                <th className="p-3 text-center text-sm font-semibold text-gray-600">Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedIssues.map(issue => (
                                <tr 
                                    key={issue.id} 
                                    className={`border-b hover:bg-light-gray cursor-pointer ${issue.status !== 'Closed' && isOverdue(issue.timestamp) ? 'bg-red-50' : ''}`}
                                    onClick={() => setSelectedIssue(issue)}
                                >
                                    <td className="p-3 font-mono text-xs">{issue.id}</td>
                                    <td className="p-3 max-w-sm truncate">{issue.description}</td>
                                    <td className="p-3">{issue.staffName}</td>
                                    <td className="p-3">{issue.timestamp}</td>
                                    <td className="p-3 text-center"><StatusChip status={issue.status} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 {totalPages > 1 && (
                    <div className="flex justify-between items-center pt-4">
                        <span className="text-sm text-gray-700">Trang {currentPage} / {totalPages}</span>
                        <div className="flex gap-2">
                            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Trước</button>
                            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Sau</button>
                        </div>
                    </div>
                )}
            </Card>
            <IssueResponseModal
                isOpen={!!selectedIssue}
                onClose={() => setSelectedIssue(null)}
                issue={selectedIssue}
                onRespond={handleRespond}
            />
            <Toast 
                show={toast.show}
                message={toast.message}
                type={toast.type}
                onClose={() => setToast(prev => ({ ...prev, show: false }))}
            />
        </>
    );
};

export default IssueMonitorPage;
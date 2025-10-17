import React, { useState } from 'react';
import Modal from '../Modal';
import { MonitorIssue, IssueStatus } from '../../types';
import MapPlaceholder from '../MapPlaceholder';
import StatusChip from '../StatusChip';

interface IssueResponseModalProps {
    isOpen: boolean;
    onClose: () => void;
    issue: MonitorIssue | null;
    onRespond: (issueId: string, response: string, newStatus: IssueStatus) => void;
}

const IssueResponseModal: React.FC<IssueResponseModalProps> = ({ isOpen, onClose, issue, onRespond }) => {
    const [response, setResponse] = useState('');
    const [newStatus, setNewStatus] = useState<IssueStatus>('New');

    React.useEffect(() => {
        if (issue) {
            setNewStatus(issue.status);
            setResponse('');
        }
    }, [issue]);

    if (!issue) return null;

    const handleSubmit = () => {
        onRespond(issue.id, response, newStatus);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Phản hồi sự cố: ${issue.id}`} size="xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <div>
                        <h4 className="font-semibold text-gray-700">Chi tiết sự cố</h4>
                        <p className="p-3 bg-light-gray rounded-lg mt-1">{issue.description}</p>
                    </div>
                     <div>
                        <h4 className="font-semibold text-gray-700">Thông tin</h4>
                        <p className="text-sm">Báo cáo bởi: <span className="font-medium">{issue.staffName}</span></p>
                        <p className="text-sm">Thời gian: <span className="font-medium">{issue.timestamp}</span></p>
                        <p className="text-sm">Khu vực: <span className="font-medium">{issue.area}</span></p>
                    </div>
                    {issue.photoUrl && (
                        <div>
                            <h4 className="font-semibold text-gray-700">Ảnh đính kèm</h4>
                            <img src={issue.photoUrl} alt="Issue evidence" className="mt-1 rounded-lg w-full h-auto max-h-48 object-cover" />
                        </div>
                    )}
                </div>
                 <div className="space-y-4">
                     <div>
                        <h4 className="font-semibold text-gray-700">Phản hồi của GSBH</h4>
                        <textarea
                            value={response}
                            onChange={(e) => setResponse(e.target.value)}
                            rows={5}
                            className="w-full mt-1 rounded-md border-gray-300 shadow-sm"
                            placeholder="Nhập nội dung phản hồi hoặc hướng xử lý..."
                        />
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-700">Cập nhật trạng thái</h4>
                         <select value={newStatus} onChange={(e) => setNewStatus(e.target.value as IssueStatus)} className="w-full mt-1 rounded-md border-gray-300 shadow-sm">
                            <option value="New">Mới</option>
                            <option value="In-progress">Đang xử lý</option>
                            <option value="Closed">Đã đóng</option>
                        </select>
                    </div>
                 </div>
            </div>
            <div className="flex justify-end gap-3 pt-6">
                <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">Hủy</button>
                <button onClick={handleSubmit} className="px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">Gửi phản hồi</button>
            </div>
        </Modal>
    );
};

export default IssueResponseModal;
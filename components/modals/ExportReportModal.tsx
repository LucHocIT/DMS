import React from 'react';
import Modal from '../Modal';

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (action: 'download' | 'email') => void;
}

const ExportReportModal: React.FC<ExportReportModalProps> = ({ isOpen, onClose, onExport }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Xuất báo cáo">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Định dạng</label>
          <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
            <option>Excel (.xlsx)</option>
            <option>PDF (.pdf)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Loại dữ liệu</label>
          <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
            <option>Dữ liệu tổng hợp</option>
            <option>Báo cáo KPI</option>
            <option>Báo cáo Doanh số</option>
            <option>Báo cáo Độ phủ</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Gửi đến Email (tùy chọn)</label>
          <input type="email" placeholder="example@dms.com" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300" onClick={onClose}>Hủy</button>
          <button className="px-4 py-2 bg-aqua-blue text-white rounded-lg hover:bg-aqua-blue/90" onClick={() => onExport('email')}>Gửi Email</button>
          <button className="px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90" onClick={() => onExport('download')}>Tải xuống</button>
        </div>
      </div>
    </Modal>
  );
};

export default ExportReportModal;

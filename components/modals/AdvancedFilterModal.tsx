import React from 'react';
import Modal from '../Modal';

interface AdvancedFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdvancedFilterModal: React.FC<AdvancedFilterModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Bộ lọc nâng cao" size="lg">
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Khu vực</label>
            <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
              <option>Tất cả</option>
              <option>TP. Hồ Chí Minh</option>
              <option>Hà Nội</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Nhân viên</label>
            <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
              <option>Tất cả</option>
              <option>Nguyễn Văn A</option>
              <option>Trần Thị B</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Tuyến</label>
            <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
              <option>Tất cả</option>
              <option>Tuyến Quận 1</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Nhóm sản phẩm</label>
            <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
              <option>Tất cả</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">Xóa bộ lọc</button>
          <button className="px-4 py-2 bg-aqua-blue text-white rounded-lg hover:bg-aqua-blue/90">Lưu bộ lọc</button>
          <button className="px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90" onClick={onClose}>Áp dụng</button>
        </div>
      </div>
    </Modal>
  );
};

export default AdvancedFilterModal;

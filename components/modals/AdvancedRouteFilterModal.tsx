import React from 'react';
import Modal from '../Modal';

interface AdvancedRouteFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdvancedRouteFilterModal: React.FC<AdvancedRouteFilterModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Bộ lọc tuyến nâng cao" size="lg">
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nhân viên phụ trách</label>
            <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
              <option>Tất cả</option>
              <option>Nguyễn Văn A</option>
              <option>Trần Thị B</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Khu vực</label>
            <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
              <option>Tất cả</option>
              <option>Quận 1</option>
              <option>Quận 3</option>
              <option>Gò Vấp</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Trạng thái</label>
            <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
              <option>Tất cả</option>
              <option>Active</option>
              <option>Locked</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Ngày viếng thăm</label>
            <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
              <option>Tất cả</option>
              <option>Thứ 2</option>
              <option>Thứ 3</option>
              <option>Thứ 4</option>
              <option>Thứ 5</option>
              <option>Thứ 6</option>
              <option>Thứ 7</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">Xóa bộ lọc</button>
          <button className="px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90" onClick={onClose}>Áp dụng</button>
        </div>
      </div>
    </Modal>
  );
};

export default AdvancedRouteFilterModal;
import React from 'react';
import Modal from '../Modal';
import SalesBarChart from '../charts/SalesBarChart';

interface ChartDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

const ChartDetailModal: React.FC<ChartDetailModalProps> = ({ isOpen, onClose, title }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="xl">
      <p className="text-sm text-gray-500 mb-4">
        This is a detailed view of the chart. More interactive elements and data breakdowns could be added here.
      </p>
      <SalesBarChart />
    </Modal>
  );
};

export default ChartDetailModal;

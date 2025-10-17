import React, { useState } from 'react';
import Card from '../../components/Card';
import ImportSuccessModal from '../../components/modals/ImportSuccessModal';

const RouteImportPage: React.FC = () => {
    const [step, setStep] = useState(1);
    const [file, setFile] = useState<File | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleFileChange = (selectedFile: File | null) => {
        if (selectedFile && selectedFile.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
            setFile(selectedFile);
        } else {
            alert("Vui lòng chỉ chọn file .xlsx");
        }
    };

    const handleImport = () => {
        console.log("Importing file:", file?.name);
        setIsModalOpen(true);
    };
    
    const handleModalClose = () => {
        setIsModalOpen(false);
        setStep(1);
        setFile(null);
    }

    const renderStepContent = () => {
        switch (step) {
            case 1:
                return (
                    <div className="text-center">
                        <div className="mx-auto w-24 h-24 text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                        </div>
                        <h3 className="text-xl font-semibold text-navy-blue mb-2">Tải lên file Excel</h3>
                        <p className="text-gray-500 mb-4">Kéo thả file .xlsx vào đây hoặc chọn từ máy tính.</p>
                        <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            accept=".xlsx"
                            onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
                        />
                         <label htmlFor="file-upload" className="cursor-pointer px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">
                            Chọn File
                        </label>
                        {file && <p className="mt-4 text-sm text-green-600">Đã chọn file: {file.name}</p>}
                        <div className="mt-6">
                            <button onClick={() => setStep(2)} disabled={!file} className="px-6 py-2 bg-aqua-blue text-white rounded-lg disabled:bg-gray-400">Tiếp tục</button>
                        </div>
                    </div>
                );
            case 2:
                return (
                     <div>
                        <h3 className="text-xl font-semibold text-navy-blue mb-2 text-center">Xem trước dữ liệu</h3>
                        <p className="text-gray-500 mb-4 text-center">Đây là 5 dòng đầu tiên từ file của bạn. Hãy đảm bảo các cột đã chính xác.</p>
                        <div className="overflow-x-auto border rounded-lg">
                           <table className="min-w-full text-sm">
                                <thead className="bg-light-gray"><tr><th className="p-2">RouteCode</th><th className="p-2">RouteName</th><th className="p-2">StaffEmail</th><th className="p-2">CustomerCode</th><th className="p-2">VisitDay</th></tr></thead>
                                <tbody>
                                    <tr className="border-b"><td>RT001</td><td>Tuyến Quận 1</td><td>nhanvien_a@dms.com</td><td>KH001</td><td>Thứ 2</td></tr>
                                    <tr className="border-b"><td>RT001</td><td>Tuyến Quận 1</td><td>nhanvien_a@dms.com</td><td>KH002</td><td>Thứ 2</td></tr>
                                    <tr><td>RT002</td><td>Tuyến Quận 3</td><td>nhanvien_b@dms.com</td><td>KH004</td><td>Thứ 3</td></tr>
                                </tbody>
                           </table>
                        </div>
                         <div className="mt-6 flex justify-center gap-4">
                            <button onClick={() => setStep(1)} className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg">Quay lại</button>
                            <button onClick={() => setStep(3)} className="px-6 py-2 bg-aqua-blue text-white rounded-lg">Tiếp tục</button>
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="text-center">
                         <div className="mx-auto w-24 h-24 text-gray-400">
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <h3 className="text-xl font-semibold text-navy-blue mb-2">Xác nhận Import</h3>
                        <p className="text-gray-500 mb-4">Sẵn sàng import dữ liệu từ file <span className="font-semibold">{file?.name}</span>.</p>
                        <div className="mt-6 flex justify-center gap-4">
                            <button onClick={() => setStep(2)} className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg">Quay lại</button>
                            <button onClick={handleImport} className="px-6 py-2 bg-navy-blue text-white rounded-lg">Xác nhận Import</button>
                        </div>
                    </div>
                );
        }
    };

    return (
        <>
        <Card title="Import tuyến bán hàng từ Excel">
            <div className="p-6">
                {renderStepContent()}
            </div>
        </Card>
        <ImportSuccessModal 
            isOpen={isModalOpen}
            onClose={handleModalClose}
            results={{ success: 18, failed: 2 }}
        />
        </>
    );
};

export default RouteImportPage;
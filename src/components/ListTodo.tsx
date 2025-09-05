import { useState } from "react";
import Pagination from "./Pagination";

type Hoadon = {
    name: string,
    money: string,
    status: boolean,
};

type ListTodoProps = {
    hoadon: Hoadon[],
    sethoadon: React.Dispatch<React.SetStateAction<Hoadon[]>>
};

export default function ListTodo({ hoadon, sethoadon }: ListTodoProps) {
    // Phân trang
    const itemsPerPage = 5;
    const [currentPage, setCurrentPage] = useState(1);
    const totalPage = Math.ceil(hoadon.length / itemsPerPage);
    const paginatedData = hoadon.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    // Modal xóa
    const [showModal, setShowModal] = useState(false);
    const [deleteIdx, setDeleteIdx] = useState<number | null>(null);
    const handleDeleteRequest = (idx: number) => {
        setDeleteIdx(idx + (currentPage - 1) * itemsPerPage);
        setShowModal(true);
    };
    const handleDeleteConfirm = () => {
        if (deleteIdx !== null) {
            sethoadon(hoadon.filter((_, i) => i !== deleteIdx));
        }
        setShowModal(false);
        setDeleteIdx(null);
    };
    const handleDeleteCancel = () => {
        setShowModal(false);
        setDeleteIdx(null);
    };

    // Sửa 
    const [editIdx, setEditIdx] = useState<number | null>(null);
    const [editName, setEditName] = useState("");
    const [editMoney, setEditMoney] = useState("");
    const [editStatus, setEditStatus] = useState(false);
    const [editError, setEditError] = useState("");
    const handleEditRequest = (idx: number) => {
        const realIdx = idx + (currentPage - 1) * itemsPerPage;
        setEditIdx(realIdx);
        setEditName(hoadon[realIdx].name);
        setEditMoney(hoadon[realIdx].money);
        setEditStatus(hoadon[realIdx].status);
    };
    const handleEditSave = () => {
        if (!editName.trim()) {
            setEditError("Tên chủ hộ không được để trống!");
            return;
        }
        if (!editMoney.trim() || isNaN(Number(editMoney))) {
            setEditError("Số tiền phải là số và không được để trống!");
            return;
        }
        sethoadon(hoadon.map((item, i) => i === editIdx ? { name: editName, money: editMoney, status: editStatus } : item));
        setEditIdx(null);
        setEditName("");
        setEditMoney("");
        setEditStatus(false);
        setEditError("");
    };
    const handleEditCancel = () => {
        setEditIdx(null);
        setEditName("");
        setEditMoney("");
        setEditStatus(false);
        setEditError("");
    };
    const handleToggleStatus = (idx: number) => {
        const realIdx = idx + (currentPage - 1) * itemsPerPage;
        sethoadon(hoadon.map((item, i) => i === realIdx ? { ...item, status: !item.status } : item));
    };
    return (
        <div className='bg-[#ffffff] flex flex-col items-center gap-6'>
            <h4 className='font-bold text-xl'>Danh sách hoá đơn</h4>
            <table className='w-[100%]'>
                <thead>
                    <tr className='bg-[#FAFAFA]'>
                        <td className='font-bold'>Tên chủ hộ</td>
                        <td className='font-bold'>Số tiền(VND)</td>
                        <td className='font-bold'>Trạng thái</td>
                        <td className='font-bold'>Hành động</td>
                    </tr>
                </thead>
                <tbody>
                    {hoadon.length === 0 ? (
                        <tr><td colSpan={4} className='text-center'>Chưa có hoá đơn nào</td></tr>
                    ) : paginatedData.map((item, idx) => (
                        editIdx === (idx + (currentPage - 1) * itemsPerPage) ? (
                            <tr key={idx} className='bg-yellow-50'>
                                <td><input value={editName} onChange={e => setEditName(e.target.value)} className='border rounded px-2' /></td>
                                <td><input value={editMoney} onChange={e => setEditMoney(e.target.value)} className='border rounded px-2' /></td>
                                <td>
                                    <select value={editStatus ? "paid" : "unpaid"} onChange={e => setEditStatus(e.target.value === "paid") } className='border rounded px-2'>
                                        <option value="unpaid">Chưa thanh toán</option>
                                        <option value="paid">Đã thanh toán</option>
                                    </select>
                                </td>
                                <td className='flex gap-2'>
                                    <button className='text-green-500 border-green-500 border-[1px] w-2/5' onClick={handleEditSave}>Lưu</button>
                                    <button className='text-gray-500 border-gray-500 border-[1px] w-2/5' onClick={handleEditCancel}>Hủy</button>
                                </td>
                            </tr>
                        ) : (
                            <tr key={idx}>
                                <td className='text-blue-400'>{item.name}</td>
                                <td>{item.money}</td>
                                <td>
                                    <span className={item.status ? 'text-green-500' : 'text-red-500'}>
                                        {item.status ? 'Đã thanh toán' : 'Chưa thanh toán'}
                                    </span>
                                    <button className='ml-2 text-xs border px-2 rounded' onClick={() => handleToggleStatus(idx)}>
                                        Đổi trạng thái
                                    </button>
                                </td>
                                <td className='flex gap-2'>
                                    <button className='text-blue-500 border-blue-500 border-[1px] w-2/5' onClick={() => handleEditRequest(idx)}>Sửa</button>
                                    <button className='text-red-400 border-red-400 border-[1px] w-2/5' onClick={() => handleDeleteRequest(idx)}>Xoá</button>
                                </td>
                            </tr>
                        )
                    ))}
                </tbody>
            </table>
            {showModal && (
                <div className='fixed inset-0 flex items-center justify-center bg-gray-50 bg-opacity-30 z-50'>
                    <div className='bg-white p-6 rounded shadow-lg'>
                        <div className='mb-4'>Bạn có chắc chắn muốn xóa hóa đơn này?</div>
                        <div className='flex gap-4 justify-end'>
                            <button className='px-4 py-2 bg-gray-300 rounded' onClick={handleDeleteCancel}>Hủy</button>
                            <button className='px-4 py-2 bg-red-500 text-white rounded' onClick={handleDeleteConfirm}>OK</button>
                        </div>
                    </div>
                </div>
            )}
            {editError && <div className='text-red-500 mt-2'>{editError}</div>}
            <Pagination
                total={hoadon.length}
                pageSize={itemsPerPage}
                current={currentPage}
                onChange={setCurrentPage}
            />
        </div>
    );
}

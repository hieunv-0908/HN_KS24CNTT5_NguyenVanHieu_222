import { PlusOutlined } from '@ant-design/icons'
import React from 'react'
type Hoadon = {
    name: string,
    money: string,
    status: boolean,
}

type Hoadons = {
    hoadon: Hoadon[],
    sethoadon: React.Dispatch<React.SetStateAction<Hoadon[]>>
}

export default function Add({ hoadon, sethoadon }: Hoadons) {
    const [name, setName] = React.useState("");
    const [money, setMoney] = React.useState("");
    const [status, setStatus] = React.useState(false);

    const [error, setError] = React.useState("");
    const handleAdd = () => {
        if (!name.trim()) {
            setError("Tên chủ hộ không được để trống!");
            return;
        }
        if (!money.trim() || isNaN(Number(money))) {
            setError("Số tiền phải là số và không được để trống!");
            return;
        }
        sethoadon([...hoadon, { name, money, status }]);
        setName("");
        setMoney("");
        setStatus(false);
        setError("");
    };

    return (
        <div className='bg-[#FFFFFF] p-8'>
            <div>
                <PlusOutlined />
                <span>Thêm hoá đơn mới</span>
            </div>
            <div className='flex gap-5'>
                <div>
                    <input type="text" className='border-[1px] rounded-[8px] p-2' placeholder='Tên chủ hộ' value={name} onChange={e => setName(e.target.value)} /> <br />
                    <label>Vui lòng nhập tên chủ hộ</label>
                </div>
                <div>
                    <input type="text" className='border-[1px] rounded-[8px] p-2' placeholder='Số tiền' value={money} onChange={e => setMoney(e.target.value)} /> <br />
                    <label>Vui lòng nhập số tiền!</label>
                </div>
                <select className='border-[1px] rounded-[8px]' value={status ? "paid" : "unpaid"} onChange={e => setStatus(e.target.value === "paid") }>
                    <option value="unpaid">Chưa thanh toán</option>
                    <option value="paid">Đã thanh toán</option>
                </select>
                <button className='border-[1px] rounded-[8px] bg-blue-400 text-zinc-50' onClick={handleAdd}>Thêm</button>
            </div>
            {error && <div className='text-red-500 mt-2'>{error}</div>}
        </div>
    )
}

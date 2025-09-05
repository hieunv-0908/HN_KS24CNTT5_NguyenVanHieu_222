import { DashboardOutlined } from '@ant-design/icons'
import React from 'react'

export default function Header() {
    return (
        <div className='flex gap-3 items-center justify-center bg-[#F0B100] rounded-[8px] p-5'>
            <DashboardOutlined/>
            <h2 className='font-bold text-2xl text-zinc-100'>Quảng lý hoá đơn tiền điện</h2>
        </div>
    )
}

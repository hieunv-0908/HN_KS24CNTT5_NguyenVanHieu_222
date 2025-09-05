import React from 'react'
import * as antd from 'antd';

type PaginationProps = {
    total: number,
    pageSize: number,
    current: number,
    onChange: (page: number) => void
}

export default function Pagination({ total, pageSize, current, onChange }: PaginationProps) {
    return (
        <div className='flex justify-end'>
            <antd.Pagination
                current={current}
                pageSize={pageSize}
                total={total}
                onChange={onChange}
                showSizeChanger={false}
            />
        </div>
    )
}

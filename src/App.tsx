import { DashboardOutlined } from '@ant-design/icons'
import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Add from './components/Add'
import ListTodo from './components/ListTodo'
import Pagination from './components/Pagination'

type Hoadon = {
  name: string,
  money: string,
  status: boolean,
}

export default function App() {
  const [cachoadon, sethoadon] = useState<Hoadon[]>([]);

  useEffect(() => {
    const data = localStorage.getItem('hoadon');
    if (data) {
      sethoadon(JSON.parse(data));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('hoadon', JSON.stringify(cachoadon));
  }, [cachoadon]);

  return (
    <div className='p-20 flex flex-col gap-8'>
      <Header></Header>
      <Add hoadon={cachoadon} sethoadon={sethoadon}></Add>
      <ListTodo hoadon={cachoadon} sethoadon={sethoadon}></ListTodo>
      <Pagination></Pagination>
    </div>
  )
}

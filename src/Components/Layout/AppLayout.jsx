import React from 'react'
import Footer from '../UI/Footer'
import Header from '../UI/Header'
import { Outlet } from 'react-router-dom'   // ✅ correct

const AppLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export default AppLayout

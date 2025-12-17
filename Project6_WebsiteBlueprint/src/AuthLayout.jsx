import React from 'react'
import Authnav from './component/Authnav'
import { Outlet } from 'react-router-dom'
function AuthLayout() {
    return (
        <>
        <Authnav/>
        
        <Outlet></Outlet>
        </>

    )
}

export default AuthLayout

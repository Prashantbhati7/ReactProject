import React from 'react'
import { Footer, Navbar } from './component';
import { Outlet } from 'react-router-dom';

function Layout() {
    return (
        <div>
            <Navbar/>
            <main>
                <Outlet/>
            </main>
            <Footer/>
        </div>
    )
}

export default Layout;

import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';

const MainLayout = () => {
    return (
        <div className='flex flex-col min-h-screen'>
            <Navbar/>
            <main className='flex-1'>
                <Outlet/>
            </main>
        </div>
    );
};

export default MainLayout;
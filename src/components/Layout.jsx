import React from 'react';
import AIHeader from './AIHeader';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <AIHeader />
      <div className="p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;

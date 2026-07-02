import React from 'react';
import Header from '../components/common/Header';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

export const ClientLayout = ({ children }) => {
  return (
    <div className="comic-layout">
      {/* Sidebar fixed left */}
      <div className="comic-sidebar"></div>

      {/* Main wrapper content */}
      <div className="main-content-wrapper">
        <Header />
        <Navbar />

        {/* Dynamic page children rendering */}
        <main className="flex-grow-1">
          {children}
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default ClientLayout;

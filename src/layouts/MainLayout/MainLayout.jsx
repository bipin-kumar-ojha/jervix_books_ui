import React from 'react';
import { Header, Footer } from '../../components/layout';
import './MainLayout.scss';

function MainLayout({ children, headerProps, footerProps }) {
  return (
    <div className="main-layout">
      <Header {...headerProps} />
      <main id="top" className="main-layout__content">
        {children}
      </main>
      <Footer {...footerProps} />
    </div>
  );
}

export default MainLayout;

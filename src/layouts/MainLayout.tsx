import MainFooter from '@/components/MainFooter';
import MainHeader from '@/components/MainHeader';
import React from 'react';

interface LayoutProps {
    children: React.ReactNode;
}

const MainLayout = ({ children }: LayoutProps) => {
    return (
        <>
            <header style={{ position: 'sticky', top: 0, zIndex: 1 }}>
                <MainHeader />
            </header>
            <main>{children}</main>
            <footer>
                <MainFooter />
            </footer>
        </>
    );
};

export default MainLayout;

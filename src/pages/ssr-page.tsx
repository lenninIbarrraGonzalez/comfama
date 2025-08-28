import MainLayout from '@/layouts/MainLayout';
import React from 'react';

const DemoSSRPage = (props: any) => {
    return (
        <MainLayout>
            <div>Demo {props.serverData.datoGenial}</div>
        </MainLayout>
    );
};

export default DemoSSRPage;

export const getServerData = () => {
    // logic from the server
    return {
        props: {
            datoGenial: 'valorGenial',
        },
    };
};

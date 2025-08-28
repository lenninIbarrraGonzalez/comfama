import * as React from 'react';
import type { HeadFC, PageProps } from 'gatsby';
import MainLayout from '@/layouts/MainLayout';
import { BannerCta } from '@comfama/comfama-ui';
import VaccinationTableContainer from '@/components/VaccinationTableContainer';

const IndexPage: React.FC<PageProps> = () => {
    return (
        <MainLayout>
            <BannerCta
                title={{
                    content: 'Baseline Frontend Comfama',
                    variant: 'h1',
                }}
                description={`Este proyecto es un boilerplate creado con Gatsby, incluye las configuraciones básicas iniciales para que puedas iniciar tu proyecto de frontend para Comfama. Aquí un ejemplo de uso de una variable de entorno: ${process.env.GATSBY_MI_API_URL}, procura eliminarla si no lo necesitas.`}
                cta={{
                    action: '#',
                    label: 'Conoce más',
                }}
                mediaUrl="https://picsum.photos/1200/800?random=14"
            />

            <VaccinationTableContainer />
        </MainLayout>
    );
};

export default IndexPage;

export const Head: HeadFC = () => <title>Comfama | Inicio</title>;

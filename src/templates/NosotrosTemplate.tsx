import MainLayout from '@/layouts/MainLayout';
import {
    BannerCta,
    Box,
    Button,
    CardSix,
    Container,
    Grid,
    Typography,
} from '@comfama/comfama-ui';
import { HeadFC, PageProps } from 'gatsby';
import React from 'react';

type PageContextType = {
    title: string;
};

export type NosotrosTemplateProps = PageProps<{}, PageContextType>;

const NosotrosTemplate = ({
    pageContext: { title },
}: NosotrosTemplateProps) => {
    return (
        <MainLayout>
            <BannerCta
                title={{
                    content: title,
                    variant: 'h1',
                }}
                description="En Comfama, contribuimos al desarrollo social y a la generación de oportunidades para la población afiliada a través de programas, servicios y alianzas sociales en las áreas de salud, educación, cultura,vivienda, recreación, crédito social, formación para el trabajo y    empleo."
                cta={{
                    action: '#',
                    label: 'Conoce más',
                }}
                mediaUrl="https://picsum.photos/1200/800?random=14"
            />
            <Container>
                <Typography variant="h2" mt={4} mb={4}>
                    Nuestros servicios
                </Typography>
                <Typography mb={4}>
                    Eu id aliqua reprehenderit labore quis non. Sit enim nisi
                    mollit irure voluptate Lorem occaecat excepteur deserunt
                    enim reprehenderit in tempor. Magna irure occaecat ex
                    aliquip consequat consequat deserunt duis ullamco labore
                    elit aliquip. Culpa Lorem officia ullamco ea quis eiusmod
                    amet est dolore fugiat cillum Lorem. Pariatur reprehenderit
                    incididunt voluptate aute consequat in dolore tempor eu ut
                    qui.
                </Typography>
                <Grid container spacing={4}>
                    <Grid item xs={12} sm={6} md={4}>
                        <CardSix
                            cta={{
                                action: '#',
                                label: 'Ver más',
                            }}
                            description="Lorem aliquip exercitation officia ea ut nostrud veniam amet nisi. Ullamco aute commodo qui voluptate."
                            mediaUrl="https://picsum.photos/450/300?random=68"
                            title="Tempor consectetur anim exercitation"
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={4}>
                        <CardSix
                            cta={{
                                action: '#',
                                label: 'Ver más',
                            }}
                            description="Lorem aliquip exercitation officia ea ut nostrud veniam amet nisi. Ullamco aute commodo qui voluptate."
                            mediaUrl="https://picsum.photos/450/300?random=69"
                            title="Laborum ad dolor cupidatat adipisicing"
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={4}>
                        <CardSix
                            cta={{
                                action: '#',
                                label: 'Ver más',
                            }}
                            description="Lorem aliquip exercitation officia ea ut nostrud veniam amet nisi. Ullamco aute commodo qui voluptate."
                            mediaUrl="https://picsum.photos/450/300?random=70"
                            title="Aliquip reprehenderit commodo dest dense"
                        />
                    </Grid>
                </Grid>
                <Box textAlign="center" mt={8} mb={8}>
                    <Button variant="contained">Todos los servicios</Button>
                </Box>
            </Container>
        </MainLayout>
    );
};

export default NosotrosTemplate;

export const Head: HeadFC = () => <title>Comfama | Nosotros</title>;

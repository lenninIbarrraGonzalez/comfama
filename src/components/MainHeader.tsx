import { Box, Link, Typography } from '@comfama/comfama-ui';
import React from 'react';

const MainHeader: React.FC = () => {
    return (
        <Box
            component="nav"
            sx={{
                width: '100%',
                padding: '1rem',
                backgroundColor: 'white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    maxWidth: '1200px',
                    margin: '0 auto',
                }}
            >
                <Box sx={{ display: 'flex', gap: '2rem' }}>
                    <Link
                        href="/nosotros"
                        sx={{
                            display: 'block',
                            width: 'fit-content',
                        }}
                        underline="none"
                    >
                        <Typography variant="subtitle2">Nosotros</Typography>
                    </Link>
                    <Link
                        href="/ssr-page"
                        sx={{
                            display: 'block',
                            width: 'fit-content',
                        }}
                        underline="none"
                    >
                        <Typography variant="subtitle2">Página SSR</Typography>
                    </Link>
                    <Link
                        href="/contacto"
                        sx={{
                            display: 'block',
                            width: 'fit-content',
                        }}
                        underline="none"
                    >
                        <Typography variant="subtitle2">Contacto</Typography>
                    </Link>
                </Box>
            </Box>
        </Box>
    );
};

export default MainHeader;

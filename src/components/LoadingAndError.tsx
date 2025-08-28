import React from 'react';
import { Typography, CircularProgress, Box } from '@comfama/comfama-ui';

interface LoadingAndErrorProps {
    loading: boolean;
    error: string | null;
}

export const LoadingAndError: React.FC<LoadingAndErrorProps> = ({
    loading,
    error,
}) => {
    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <CircularProgress sx={{ mt: 2 }} />
            </Box>
        );
    }

    if (error) {
        return (
            <Typography color="error" sx={{ mt: 2 }}>
                {error}
            </Typography>
        );
    }

    return null;
};

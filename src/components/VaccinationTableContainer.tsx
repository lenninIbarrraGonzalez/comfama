import React, { useEffect } from 'react';
import { Paper, Typography, Button, Box } from '@comfama/comfama-ui';
import { useVaccinationData } from '../hooks/useVaccinationData';
import { useVaccinationFilters } from '../hooks/useVaccinationFilters';
import { VaccinationFiltersComponent } from './VaccinationFilters';
import { VaccinationDataTable } from './VaccinationDataTable';
import { LoadingAndError } from './LoadingAndError';
import { excelUtils } from '../utils/excel.utils';
import { VACCINATION_CONFIG } from '../constants/vaccination.constants';
import { useDebounce } from '../hooks/useDebounce';

const VaccinationTableContainer: React.FC = () => {
    const { datos, biologicos, sedes, cargando, error, fetchVacunas } =
        useVaccinationData();

    const { filters, filteredData, updateFilter, resetFilters } =
        useVaccinationFilters(datos);

    // Debounce para el filtro de biológico para evitar llamadas excesivas a la API
    const debouncedBiologico = useDebounce(filters.biologico, 700);

    // Efecto para hacer la llamada a la API cuando cambie el biológico debounced
    useEffect(() => {
        if (debouncedBiologico !== '') {
            fetchVacunas(debouncedBiologico);
        } else {
            fetchVacunas(VACCINATION_CONFIG.INITIAL_COD_MAT_SIEPS);
        }
    }, [debouncedBiologico, fetchVacunas]);

    const handleBiologicoChange = (value: string) => {
        updateFilter('biologico', value);
        // La llamada a la API se maneja en el useEffect con debounce
    };

    const handleExportExcel = () => {
        excelUtils.exportVaccinationData(filteredData);
    };

    const handleResetFilters = () => {
        resetFilters();
        fetchVacunas(VACCINATION_CONFIG.INITIAL_COD_MAT_SIEPS);
    };

    return (
        <Paper sx={{ p: 4 }}>
            <Typography variant="h6">Vacunas</Typography>
            <Typography variant="h5" gutterBottom>
                Reporte gestión de vacunas. Acá podrá encontrar las vacunas
                disponibles en cada uno de los CIS.
            </Typography>

            <VaccinationFiltersComponent
                filters={filters}
                biologicos={biologicos}
                sedes={sedes}
                onFilterChange={updateFilter}
                onBiologicoChange={handleBiologicoChange}
                onResetFilters={handleResetFilters}
            />

            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleExportExcel}
                >
                    Exportar a Excel
                </Button>

                <Button
                    variant="outlined"
                    color="secondary"
                    onClick={handleResetFilters}
                >
                    Limpiar filtros
                </Button>
            </Box>

            <LoadingAndError loading={cargando} error={error} />

            {!cargando && !error && (
                <VaccinationDataTable data={filteredData} />
            )}
        </Paper>
    );
};

export default VaccinationTableContainer;

import { useState, useEffect, useCallback } from 'react';
import { VacunaItem, Biologico, Sede } from '../types/vaccination.types';
import { vaccinationService } from '../services/vaccination.service';
import { VACCINATION_CONFIG } from '../constants/vaccination.constants';

export const useVaccinationData = () => {
    const [datos, setDatos] = useState<VacunaItem[]>([]);
    const [biologicos, setBiologicos] = useState<Biologico[]>([]);
    const [sedes, setSedes] = useState<Sede[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchVacunas = useCallback(async (codigoMaterial: string) => {
        try {
            setCargando(true);
            setError(null);
            const data = await vaccinationService.fetchVacunas(codigoMaterial);
            setDatos(data);
        } catch (err: any) {
            setError(err.message || 'Error desconocido');
        } finally {
            setCargando(false);
        }
    }, []);

    const loadInitialData = useCallback(async () => {
        try {
            setCargando(true);

            // Cargar datos de catálogos y vacunas en paralelo
            const [biologicosData, sedesData, vacunasData] = await Promise.all([
                vaccinationService.fetchBiologicos(),
                vaccinationService.fetchSedes(),
                vaccinationService.fetchVacunas(VACCINATION_CONFIG.INITIAL_COD_MAT_SIEPS),
            ]);

            setBiologicos(biologicosData);
            setSedes(sedesData);
            setDatos(vacunasData);
        } catch (error) {
            setError('Error al cargar los datos iniciales');
        } finally {
            setCargando(false);
        }
    }, []);

    useEffect(() => {
        loadInitialData();
    }, [loadInitialData]);

    return {
        datos,
        biologicos,
        sedes,
        cargando,
        error,
        fetchVacunas,
        refetch: loadInitialData,
    };
};

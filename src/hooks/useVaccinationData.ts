import { useState, useEffect, useCallback } from 'react';
import { VacunaItem, Biologico, Sede } from '../types/vaccination.types';
import { vaccinationService } from '../services/vaccination.service';
import { VACCINATION_CONFIG } from '../constants/vaccination.constants';
import { tokenUtils } from '../utils/token.utils';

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

            // Intentar cargar token desde sessionStorage
            const tokenDeSession = tokenUtils.getFromSession();
            if (tokenUtils.isValid(tokenDeSession)) {
                vaccinationService.setTokenInfo(tokenDeSession);
            }

            // Cargar datos de catálogos y vacunas en paralelo
            const [biologicosData, sedesData] = await Promise.all([
                vaccinationService.fetchBiologicos(),
                vaccinationService.fetchSedes(),
            ]);

            setBiologicos(biologicosData);
            setSedes(sedesData);

            await fetchVacunas(VACCINATION_CONFIG.INITIAL_COD_MAT_SIEPS);
        } catch (error) {
            setError('Error al cargar los datos iniciales');
        } finally {
            setCargando(false);
        }
    }, [fetchVacunas]);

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

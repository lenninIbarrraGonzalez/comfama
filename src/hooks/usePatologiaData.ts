import { useState, useEffect, useCallback } from 'react';
import { vaccinationService, Patologia } from '../services/vaccination.service';

export const usePatologiaData = () => {
    const [patologias, setPatologias] = useState<Patologia[]>([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [yaSeCargoInicio, setYaSeCargoInicio] = useState(false);

    const fetchPatologias = useCallback(async () => {
        try {
            setCargando(true);
            setError(null);
            const data = await vaccinationService.fetchPatologias();
            setPatologias(data);
            setYaSeCargoInicio(true);
        } catch (err: any) {
            setError(err.message || 'Error desconocido al cargar patologías');
        } finally {
            setCargando(false);
        }
    }, []);

    const getPatologiaByBiologicoId = useCallback(
        (idBiologico: string | number): Patologia | undefined => {
            const id =
                typeof idBiologico === 'number'
                    ? idBiologico.toString()
                    : idBiologico;
            return patologias.find((p) => p.IdBiologico === id);
        },
        [patologias]
    );

    const getPatologiasWithDescription = useCallback((): Patologia[] => {
        return patologias.filter(
            (p) =>
                p.DescripcionPatologia && p.DescripcionPatologia.trim() !== ''
        );
    }, [patologias]);

    // FUNCIÓN MEJORADA DE BÚSQUEDA
    const searchPatologias = useCallback(
        (searchTerm: string): Patologia[] => {
            if (!searchTerm.trim()) return [];

            const term = searchTerm.toLowerCase().trim();

            const resultados = patologias.filter((p) => {
                // Limpiar la descripción de caracteres especiales y comillas
                const descripcionLimpia = (p.DescripcionPatologia || '')
                    .replace(/["\n\r]/g, ' ') // Remover comillas y saltos de línea
                    .replace(/\s+/g, ' ') // Normalizar espacios
                    .toLowerCase()
                    .trim();

                const coincideDescripcion = descripcionLimpia.includes(term);
                const coincideId = p.IdBiologico?.toString().includes(term);

                return coincideDescripcion || coincideId;
            });

            return resultados;
        },
        [patologias]
    );

    // Cargar patologías SOLO UNA VEZ al montar el hook
    useEffect(() => {
        if (!yaSeCargoInicio) {
            fetchPatologias();
        }
    }, [fetchPatologias, yaSeCargoInicio]);

    return {
        patologias,
        cargando,
        error,
        fetchPatologias,
        getPatologiaByBiologicoId,
        getPatologiasWithDescription,
        searchPatologias,
        refetch: fetchPatologias,
        yaSeCargoInicio,
    };
};

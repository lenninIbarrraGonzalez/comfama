import { VacunaItem, VaccinationFilters } from '../types/vaccination.types';

export const filterUtils = {
    applyFilters: (
        data: VacunaItem[],
        filters: VaccinationFilters
    ): VacunaItem[] => {
        if (!Array.isArray(data)) {
            return [];
        }

        const filteredData = data.filter((item) => {
            // Filtro por enfermedad
            const matchesEnfermedad =
                !filters.enfermedad ||
                filters.enfermedad === '' ||
                item.ENFERMEDAD?.toLowerCase().includes(
                    filters.enfermedad.toLowerCase()
                );

            // Filtro por sede (comparando ID) - CORREGIDO
            const matchesSede =
                !filters.sede ||
                filters.sede === '' ||
                String(item.ID_SEDE) === String(filters.sede);

            // Filtro por nombre de biológico (nombre de la vacuna)
            const matchesNombreBiologico =
                !filters.nombreBiologico ||
                filters.nombreBiologico === '' ||
                item.TEXTO_BREVE?.toLowerCase().includes(
                    filters.nombreBiologico.toLowerCase()
                );

            const result =
                matchesEnfermedad && matchesSede && matchesNombreBiologico;

            return result;
        });

        return filteredData;
    },
};

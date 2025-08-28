import { useState, useMemo } from 'react';
import { VacunaItem, VaccinationFilters } from '../types/vaccination.types';
import { filterUtils } from '../utils/filters.utils';

export const useVaccinationFilters = (data: VacunaItem[]) => {
    const [filters, setFilters] = useState<VaccinationFilters>({
        enfermedad: '',
        sede: '',
        biologico: '',
        nombreBiologico: '',
        patologia: '', // Nuevo campo agregado
    });

    const filteredData = useMemo(() => {
        return filterUtils.applyFilters(data, filters);
    }, [data, filters]);

    const updateFilter = (key: keyof VaccinationFilters, value: string) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    const resetFilters = () => {
        setFilters({
            enfermedad: '',
            sede: '',
            biologico: '',
            nombreBiologico: '',
            patologia: '', // Resetear el nuevo campo
        });
    };

    return {
        filters,
        filteredData,
        updateFilter,
        resetFilters,
    };
};

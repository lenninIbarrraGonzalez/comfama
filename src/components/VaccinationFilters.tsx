import React, { useMemo } from 'react';
import {
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Box,
} from '@comfama/comfama-ui';
import {
    Biologico,
    Sede,
    VaccinationFilters,
} from '../types/vaccination.types';
import { usePatologiaData } from '@/hooks/usePatologiaData';
import { useDebounce } from '@/hooks/useDebounce';

interface VaccinationFiltersProps {
    filters: VaccinationFilters;
    biologicos: Biologico[];
    sedes: Sede[];
    onFilterChange: (key: keyof VaccinationFilters, value: string) => void;
    onBiologicoChange: (value: string) => void;
    onResetFilters: () => void;
}

export const VaccinationFiltersComponent: React.FC<VaccinationFiltersProps> = ({
    filters,
    biologicos,
    sedes,
    onFilterChange,
    onBiologicoChange,
}) => {
    // CARGAR PATOLOGÍAS UNA SOLA VEZ AL INICIO
    const {
        searchPatologias,
        cargando: cargandoPatologias,
        yaSeCargoInicio,
    } = usePatologiaData();

    // Debounce para el filtro de nombre de biológico
    const debouncedNombreBiologico = useDebounce(filters.nombreBiologico, 700);
    
    // Debounce para el filtro de patología
    const debouncedPatologia = useDebounce(filters.patologia, 700);

    // Solo usar patologías si ya se cargaron y hay filtro activo
    const shouldUsePatologias =
        yaSeCargoInicio && debouncedPatologia && debouncedPatologia.trim() !== '';

    // Función para buscar IDs de biológicos que contengan el texto de patología
    const getBiologicosIdsByPatologia = useMemo(() => {
        if (!shouldUsePatologias) {
            return [];
        }

        try {
            const patologiasEncontradas = searchPatologias(debouncedPatologia);
            return patologiasEncontradas.map((p) => p.IdBiologico.toString());
        } catch (error) {
            console.error('Error buscando patologías:', error);
            return [];
        }
    }, [debouncedPatologia, searchPatologias, shouldUsePatologias]);

    // Filtrar biológicos basado en el texto del nombre Y la patología
    const biologicosFiltrados = useMemo(() => {
        let filtrados = [...biologicos];

        // Filtrar por nombre de biológico (usando el valor debounced)
        if (debouncedNombreBiologico && debouncedNombreBiologico.trim() !== '') {
            filtrados = filtrados.filter((b) =>
                b.Descripcion.toLowerCase().includes(
                    debouncedNombreBiologico.toLowerCase().trim()
                )
            );
        }

        // Filtrar por patología SOLO si ya se cargaron las patologías
        if (shouldUsePatologias) {
            const idsConPatologia = getBiologicosIdsByPatologia;
            if (idsConPatologia.length > 0) {
                filtrados = filtrados.filter((b) =>
                    idsConPatologia.includes(b.IdBiologico.toString())
                );
            } else {
                // Si no se encontraron patologías, no mostrar ningún biológico
                filtrados = [];
            }
        }

        return filtrados;
    }, [
        biologicos,
        debouncedNombreBiologico,
        shouldUsePatologias,
        getBiologicosIdsByPatologia,
        yaSeCargoInicio,
    ]);

    const handleNombreBiologicoChange = (value: string) => {
        onFilterChange('nombreBiologico', value);

        // Si hay una selección previa y el filtro nuevo no incluye esa selección, limpiarla
        if (filters.biologico && value.trim() !== '') {
            const biologicoSeleccionado = biologicos.find(
                (b) => b.IdBiologico.toString() === filters.biologico
            );
            if (biologicoSeleccionado) {
                const coincide =
                    biologicoSeleccionado.Descripcion.toLowerCase().includes(
                        value.toLowerCase().trim()
                    );
                if (!coincide) {
                    onBiologicoChange('');
                }
            }
        }
    };

    const handlePatologiaChange = (value: string) => {
        onFilterChange('patologia', value);

        // Si se está borrando el filtro de patología, no hacer nada más
        if (!value.trim()) {
            return;
        }

        // Solo limpiar biológico seleccionado si hay conflicto Y ya se cargaron patologías
        if (filters.biologico && value.trim() !== '' && yaSeCargoInicio) {
            try {
                const patologiasCoincidentes = searchPatologias(value);
                const idsConPatologia = patologiasCoincidentes.map((p) =>
                    p.IdBiologico.toString()
                );

                if (
                    idsConPatologia.length > 0 &&
                    !idsConPatologia.includes(filters.biologico)
                ) {
                    onBiologicoChange('');
                }
            } catch (error) {
                console.error('Error procesando patologías:', error);
            }
        }
    };

    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-start',
                    flexDirection: {
                        xs: 'column',
                        sm: 'row',
                    },
                    gap: 2,
                    mb: 2,
                }}
            >
                <TextField
                    label="Código del Biológico"
                    variant="outlined"
                    value={filters.biologico}
                    onChange={(e) => onBiologicoChange(e.target.value)}
                    sx={{ width: '300px' }}
                />

                <TextField
                    label="Nombre del Biológico"
                    variant="outlined"
                    value={filters.nombreBiologico}
                    onChange={(e) =>
                        handleNombreBiologicoChange(e.target.value)
                    }
                    placeholder="Ej: antigri, covid, hepatitis..."
                    sx={{ width: '300px' }}
                />

                <TextField
                    label="Filtrar por Patología (Opcional)"
                    variant="outlined"
                    value={filters.patologia}
                    onChange={(e) => handlePatologiaChange(e.target.value)}
                    placeholder="Ej: respiratoria, muscular, cardíaca..."
                    sx={{ width: '300px' }}
                    helperText={
                        filters.patologia && filters.patologia.trim() !== ''
                            ? !yaSeCargoInicio
                                ? 'Cargando patologías...'
                                : cargandoPatologias
                                  ? 'Buscando...'
                                  : getBiologicosIdsByPatologia.length > 0
                                    ? `${getBiologicosIdsByPatologia.length} biológico(s) encontrado(s)`
                                    : 'No se encontraron coincidencias'
                            : yaSeCargoInicio
                              ? 'Empiece a escribir para buscar'
                              : 'Cargando patologías...'
                    }
                />
            </Box>

            <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                <FormControl sx={{ width: '300px' }}>
                    <InputLabel id="vacuna-select-label">Vacuna</InputLabel>
                    <Select
                        labelId="vacuna-select-label"
                        value={filters.biologico}
                        label="Vacuna"
                        onChange={(e) => onBiologicoChange(e.target.value)}
                    >
                        {biologicosFiltrados.length === 0 ? (
                            <MenuItem value="" disabled>
                                {cargandoPatologias
                                    ? 'Cargando...'
                                    : filters.nombreBiologico ||
                                        shouldUsePatologias
                                      ? 'No se encontraron vacunas con los filtros aplicados'
                                      : 'No hay vacunas disponibles'}
                            </MenuItem>
                        ) : (
                            biologicosFiltrados.map((b) => (
                                <MenuItem
                                    key={b.IdBiologico}
                                    value={b.IdBiologico.toString()}
                                >
                                    {b.Descripcion}
                                </MenuItem>
                            ))
                        )}
                    </Select>
                </FormControl>

                <TextField
                    select
                    label="Sede"
                    value={filters.sede}
                    onChange={(e) => onFilterChange('sede', e.target.value)}
                    sx={{ width: '300px' }}
                >
                    <MenuItem value="">Todas las sedes</MenuItem>
                    {sedes.map((s) => (
                        <MenuItem key={s.IdSede} value={s.IdSede.toString()}>
                            {s.Descripcion}
                        </MenuItem>
                    ))}
                </TextField>

                {/* <TextField
                    label="Filtrar por Enfermedad"
                    variant="outlined"
                    value={filters.enfermedad}
                    onChange={(e) =>
                        onFilterChange('enfermedad', e.target.value)
                    }
                    sx={{ width: '300px' }}
                /> */}
            </Box>
        </>
    );
};

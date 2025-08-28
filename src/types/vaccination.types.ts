export interface Biologico {
    IdBiologico: number;
    Descripcion: string;
}

export interface Sede {
    IdSede: number;
    Descripcion: string;
}

export interface VacunaItem {
    TEXTO_BREVE: string;
    ENFERMEDAD?: string;
    CANT_DISPONIBLE: number;
    DENOMINACION_ALM: string;
    FECHA_VENC: string;
    OBSERVACION?: string;
    VALOR_CATEGORIA_A: number;
    VALOR_CATEGORIA_B: number;
    VALOR_CATEGORIA_C: number;
    VALOR_CATEGORIA_D: number;
    VALOR_EMPRESA_AFI: number;
    VALOR_EMPRESA_NO_AFI: number;
    ID_BIOLOGICO: number;
    ID_SEDE: number;
    EDAD?: number;
}

export interface TokenInfo {
    token: string;
    expiraEn: number;
}

// Tipo actualizado con los nuevos campos
export interface VaccinationFilters {
    enfermedad: string;
    sede: string;
    biologico: string;
    nombreBiologico: string;
    patologia: string; // Nuevo campo para filtrar por patología
}

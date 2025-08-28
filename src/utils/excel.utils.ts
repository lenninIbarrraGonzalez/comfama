import * as XLSX from 'xlsx';
import { VacunaItem } from '../types/vaccination.types';

export const excelUtils = {
    exportVaccinationData: (data: VacunaItem[], filename?: string): void => {
        const datosParaExportar = data.map((item) => ({
            Vacuna: item.TEXTO_BREVE,
            Enfermedad: item.ENFERMEDAD || 'N/A',
            Edad: item.EDAD || 'N/A',
            Stock: item.CANT_DISPONIBLE,
            Sede: item.DENOMINACION_ALM,
            Vencimiento: item.FECHA_VENC,
            Observaciones: item.OBSERVACION || 'N/A',
            'Tarifa A': item.VALOR_CATEGORIA_A,
            'Tarifa B': item.VALOR_CATEGORIA_B,
            'Tarifa C': item.VALOR_CATEGORIA_C,
            'Tarifa D': item.VALOR_CATEGORIA_D,
            'Valor tarifa empresa afiliadas': item.VALOR_EMPRESA_AFI,
            'Valor tarifa empresa no afiliada': item.VALOR_EMPRESA_NO_AFI,
        }));

        const worksheet = XLSX.utils.json_to_sheet(datosParaExportar);

        const columnWidths = [
            { wch: 25 },
            { wch: 20 },
            { wch: 10 },
            { wch: 10 },
            { wch: 25 },
            { wch: 15 },
            { wch: 30 },
            { wch: 12 },
            { wch: 12 },
            { wch: 12 },
            { wch: 12 },
            { wch: 12 },
            { wch: 12 },
        ];

        worksheet['!cols'] = columnWidths;

        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Vacunas');

        const fechaFormateada = new Date()
            .toISOString()
            .slice(0, 19)
            .replace(/[:.]/g, '-');

        const nombreArchivo = filename || `Vacunas_sap_${fechaFormateada}.xlsx`;
        XLSX.writeFile(workbook, nombreArchivo);
    },
};

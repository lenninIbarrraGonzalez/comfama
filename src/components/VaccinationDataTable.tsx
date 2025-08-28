import React from 'react';
import {
    Box,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Paper,
    TableContainer,
} from '@comfama/comfama-ui';
import { VacunaItem } from '../types/vaccination.types';

interface VaccinationDataTableProps {
    data: VacunaItem[];
}

export const VaccinationDataTable: React.FC<VaccinationDataTableProps> = ({
    data,
}) => {
    return (
        <Box sx={{ height: "100vh", display: "flex", flexDirection: "column" }}>

        <TableContainer  component={Paper} sx={{ flex: 1, overflow: "auto", }}>
            <Table stickyHeader>
                <TableHead>
                    <TableRow>
                        <TableCell>#</TableCell>
                        <TableCell>Vacuna</TableCell>
                        <TableCell>Enfermedad</TableCell>
                        <TableCell>Edad</TableCell>
                        <TableCell>Stock</TableCell>
                        <TableCell>Sede</TableCell>
                        <TableCell>Vencimiento</TableCell>
                        <TableCell>Observaciones</TableCell>
                        <TableCell>Tarifa A</TableCell>
                        <TableCell>Tarifa B</TableCell>
                        <TableCell>Tarifa C</TableCell>
                        <TableCell>Tarifa D</TableCell>
                        <TableCell>Valor Tarifa Empresa Afiliadas</TableCell>
                        <TableCell>Valor Tarifa Empresa No Afiliadas</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.length > 0 ? (
                        data.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell>{index + 1}</TableCell>
                                <TableCell>{item.TEXTO_BREVE}</TableCell>
                                <TableCell>
                                    {item.ENFERMEDAD || 'N/A'}
                                </TableCell>
                                <TableCell>{item.EDAD || 'N/A'}</TableCell>
                                <TableCell>{item.CANT_DISPONIBLE}</TableCell>
                                <TableCell>{item.DENOMINACION_ALM}</TableCell>
                                <TableCell>{item.FECHA_VENC}</TableCell>
                                <TableCell>
                                    {item.OBSERVACION || 'N/A'}
                                </TableCell>
                                <TableCell>{item.VALOR_CATEGORIA_A}</TableCell>
                                <TableCell>{item.VALOR_CATEGORIA_B}</TableCell>
                                <TableCell>{item.VALOR_CATEGORIA_C}</TableCell>
                                <TableCell>{item.VALOR_CATEGORIA_D}</TableCell>
                                <TableCell>{item.VALOR_EMPRESA_AFI}</TableCell>
                                <TableCell>
                                    {item.VALOR_EMPRESA_NO_AFI}
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={14} align="center">
                                No se encontraron datos
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </TableContainer>
        </Box>
    );
};

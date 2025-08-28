import {
    TokenInfo,
    VacunaItem,
    Biologico,
    Sede,
} from '../types/vaccination.types';
import { API_ENDPOINTS, API_CONFIG } from '../constants/vaccination.constants';
import { tokenUtils } from '../utils/token.utils';

// Agregar el tipo Patologia
export interface Patologia {
    IdBiologico: string;
    DescripcionPatologia: string;
}

class VaccinationService {
    private tokenInfo: TokenInfo | null = null;

    async getTokenIfNecessary(): Promise<string> {
        const tokenActual = tokenUtils.getFromSession();

        if (tokenUtils.isValid(tokenActual)) {
            if (
                !this.tokenInfo ||
                this.tokenInfo.token !== tokenActual!.token
            ) {
                this.tokenInfo = tokenActual;
            }
            return tokenActual!.token;
        }

        try {
            const tokenResponse = await fetch(API_ENDPOINTS.TOKEN, {
                method: 'POST',
                mode: 'cors',
                headers: {
                    apikey: API_CONFIG.API_KEY,
                    Origin: API_CONFIG.ORIGIN,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ action: 'getJWT' }),
            });

            if (!tokenResponse.ok) {
                throw new Error('Error al obtener el token');
            }

            const tokenData = await tokenResponse.json();
            const nuevoToken = tokenData.data.id_token;
            const nuevaTokenInfo = tokenUtils.createTokenInfo(nuevoToken);

            this.tokenInfo = nuevaTokenInfo;
            tokenUtils.saveToSession(nuevaTokenInfo);

            return nuevoToken;
        } catch (error) {
            throw new Error(
                'Error al obtener el token: ' + (error as Error).message
            );
        }
    }

    async fetchVacunas(codigoMaterial: string): Promise<VacunaItem[]> {
        const token = await this.getTokenIfNecessary();

        const url = new URL(API_ENDPOINTS.CONSULTAR);
        url.searchParams.append('COD_MAT_SIEPS', codigoMaterial);
        url.searchParams.append('Token', token);

        const response = await fetch(url.toString(), {
            method: 'GET',
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${token}`,
            },
            mode: 'cors',
        });

        if (!response.ok) {
            throw new Error(`Error en la consulta: ${response.status}`);
        }

        const data = await response.json();
        return Array.isArray(data?.RESPONSE) ? data.RESPONSE : [];
    }

    async fetchBiologicos(): Promise<Biologico[]> {
        const response = await fetch(API_ENDPOINTS.BIOLOGICO, {
            method: 'GET',
            headers: {
                Accept: 'application/json',
            },
            mode: 'cors',
        });

        if (!response.ok) {
            throw new Error('Error al obtener los datos de Biologico');
        }

        const data = await response.json();
        if (Array.isArray(data?.biologico)) {
            return data.biologico.map((biologico: any) => ({
                IdBiologico: biologico.IdBiologico,
                Descripcion: biologico.Descripcion,
            }));
        }
        return [];
    }

    async fetchSedes(): Promise<Sede[]> {
        const response = await fetch(API_ENDPOINTS.SEDE, {
            method: 'GET',
            headers: {
                Accept: 'application/json',
            },
            mode: 'cors',
        });

        if (!response.ok) {
            throw new Error('Error al obtener los datos de Sede');
        }

        const data = await response.json();
        if (Array.isArray(data?.sede)) {
            return data.sede.map((sede: any) => ({
                IdSede: sede.IdSede,
                Descripcion: sede.Descripcion,
            }));
        }
        return [];
    }

    // MÉTODO CORREGIDO PARA PATOLOGÍAS
    async fetchPatologias(): Promise<Patologia[]> {
        try {
            const response = await fetch(API_ENDPOINTS.PATOLOGICO, {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                },
                mode: 'cors',
            });

            if (!response.ok) {
                // En lugar de lanzar un error inmediatamente,
                // devolvemos array vacío para errores del servidor
                console.warn(
                    `Error del servidor al obtener patologías: ${response.status}. Devolviendo array vacío.`
                );
                return [];
            }

            const data = await response.json();

            // Verificar que la respuesta tenga el formato esperado
            if (data.code === 200 && Array.isArray(data?.patologia)) {
                return data.patologia.map((patologia: any) => ({
                    IdBiologico: patologia.IdBiologico,
                    DescripcionPatologia: patologia.DescripcionPatologia || '',
                }));
            }

            console.warn(
                'Estructura de respuesta inesperada para patologías:',
                data
            );
            return [];
        } catch (error) {
            // Log del error pero devolver array vacío en lugar de lanzar excepción
            console.error('Error en fetchPatologias:', error);
            console.warn(
                'Devolviendo array vacío debido a error en fetchPatologias'
            );
            return [];
        }
    }

    setTokenInfo(tokenInfo: TokenInfo | null): void {
        this.tokenInfo = tokenInfo;
    }

    getTokenInfo(): TokenInfo | null {
        return this.tokenInfo;
    }
}

export const vaccinationService = new VaccinationService();

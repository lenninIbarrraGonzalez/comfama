// __tests__/services/vaccination.service.test.ts
import { vaccinationService } from '../services/vaccination.service';

// Mock de fetch global
(global as any).fetch = jest.fn();

jest.mock('../constants/vaccination.constants', () => ({
    API_ENDPOINTS: {
        BIOLOGICO: 'https://api.example.com/biologico',
        CONSULTAR: 'https://api.example.com/consultar',
        SEDE: 'https://api.example.com/sede',
        PATOLOGICO: 'https://api.example.com/patologico',
    },
}));

describe('VaccinationService - 100% Coverage', () => {
    let mockFetch: jest.MockedFunction<typeof fetch>;

    beforeEach(() => {
        mockFetch = fetch as jest.MockedFunction<typeof fetch>;
        jest.clearAllMocks();
    });

    describe('fetchVacunas', () => {
        test('debería construir URL correcta con parámetros y headers', async () => {
            const codMatSieps = '12345';
            const vacunasMock = [
                { id: '1', nombre: 'COVID-19 Primera Dosis', fecha: '2024-01-15' },
            ];

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({ RESPONSE: vacunasMock }),
            } as Response);

            const result = await vaccinationService.fetchVacunas(codMatSieps);
            expect(result).toEqual(vacunasMock);

            expect(mockFetch).toHaveBeenCalledWith(
                'https://api.example.com/consultar?COD_MAT_SIEPS=12345&Token=na',
                expect.objectContaining({
                    method: 'GET',
                    headers: {
                        Accept: 'application/json',
                        Authorization: 'Bearer na',
                    },
                    mode: 'cors',
                })
            );
        });

        test('debería lanzar error cuando response.ok es false', async () => {
            const codMatSieps = '12345';
            mockFetch.mockResolvedValue({
                ok: false,
                status: 403,
            } as Response);

            await expect(vaccinationService.fetchVacunas(codMatSieps)).rejects.toThrow(
                'Error en la consulta: 403'
            );
        });

        test('debería retornar array vacío cuando data.RESPONSE no es array', async () => {
            const codMatSieps = '12345';
            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({}), // Sin RESPONSE
            } as Response);

            const result = await vaccinationService.fetchVacunas(codMatSieps);
            expect(result).toEqual([]);
        });

        test('debería retornar array vacío cuando data.RESPONSE es null', async () => {
            const codMatSieps = '12345';
            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({ RESPONSE: null }),
            } as Response);

            const result = await vaccinationService.fetchVacunas(codMatSieps);
            expect(result).toEqual([]);
        });

        test('debería retornar array vacío cuando data.RESPONSE es undefined', async () => {
            const codMatSieps = '12345';
            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({ RESPONSE: undefined }),
            } as Response);

            const result = await vaccinationService.fetchVacunas(codMatSieps);
            expect(result).toEqual([]);
        });
    });

    describe('fetchBiologicos', () => {
        test('debería retornar datos mapeados correctamente', async () => {
            const biologicosMock = [
                { IdBiologico: '12345', Descripcion: 'Vacuna COVID-19' },
                { IdBiologico: '67890', Descripcion: 'Vacuna Influenza' },
            ];

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({ biologico: biologicosMock }),
            } as Response);

            const result = await vaccinationService.fetchBiologicos();
            expect(result).toEqual([
                { IdBiologico: '12345', Descripcion: 'Vacuna COVID-19' },
                { IdBiologico: '67890', Descripcion: 'Vacuna Influenza' },
            ]);
            
            expect(mockFetch).toHaveBeenCalledWith(
                'https://api.example.com/biologico',
                expect.objectContaining({
                    method: 'GET',
                    headers: { Accept: 'application/json' },
                    mode: 'cors',
                })
            );
        });

        test('debería lanzar error cuando response.ok es false', async () => {
            mockFetch.mockResolvedValue({
                ok: false,
                status: 500,
            } as Response);

            await expect(vaccinationService.fetchBiologicos()).rejects.toThrow(
                'Error al obtener los datos de Biologico'
            );
        });

        test('debería retornar array vacío cuando data.biologico no es array', async () => {
            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({ biologico: null }),
            } as Response);

            const result = await vaccinationService.fetchBiologicos();
            expect(result).toEqual([]);
        });

        test('debería retornar array vacío cuando data.biologico es undefined', async () => {
            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({}),
            } as Response);

            const result = await vaccinationService.fetchBiologicos();
            expect(result).toEqual([]);
        });

        test('debería mapear correctamente propiedades faltantes en biologicos', async () => {
            const biologicosMock = [
                { IdBiologico: '12345' }, // Sin Descripcion
                { Descripcion: 'Solo descripción' }, // Sin IdBiologico
            ];

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({ biologico: biologicosMock }),
            } as Response);

            const result = await vaccinationService.fetchBiologicos();
            expect(result).toEqual([
                { IdBiologico: '12345', Descripcion: undefined },
                { IdBiologico: undefined, Descripcion: 'Solo descripción' },
            ]);
        });
    });

    describe('fetchSedes', () => {
        test('debería retornar datos mapeados correctamente', async () => {
            const sedesMock = [
                { IdSede: '001', Descripcion: 'Sede Central' },
                { IdSede: '002', Descripcion: 'Sede Norte' },
            ];

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({ sede: sedesMock }),
            } as Response);

            const result = await vaccinationService.fetchSedes();
            expect(result).toEqual([
                { IdSede: '001', Descripcion: 'Sede Central' },
                { IdSede: '002', Descripcion: 'Sede Norte' },
            ]);
            
            expect(mockFetch).toHaveBeenCalledWith(
                'https://api.example.com/sede',
                expect.objectContaining({
                    method: 'GET',
                    headers: { Accept: 'application/json' },
                    mode: 'cors',
                })
            );
        });

        test('debería lanzar error cuando response.ok es false', async () => {
            mockFetch.mockResolvedValue({
                ok: false,
                status: 404,
            } as Response);

            await expect(vaccinationService.fetchSedes()).rejects.toThrow(
                'Error al obtener los datos de Sede'
            );
        });

        test('debería retornar array vacío cuando data.sede no es array', async () => {
            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({ sede: null }),
            } as Response);

            const result = await vaccinationService.fetchSedes();
            expect(result).toEqual([]);
        });

        test('debería retornar array vacío cuando data.sede es undefined', async () => {
            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({}),
            } as Response);

            const result = await vaccinationService.fetchSedes();
            expect(result).toEqual([]);
        });

        test('debería mapear correctamente propiedades faltantes en sedes', async () => {
            const sedesMock = [
                { IdSede: '001' }, // Sin Descripcion
                { Descripcion: 'Solo descripción' }, // Sin IdSede
            ];

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({ sede: sedesMock }),
            } as Response);

            const result = await vaccinationService.fetchSedes();
            expect(result).toEqual([
                { IdSede: '001', Descripcion: undefined },
                { IdSede: undefined, Descripcion: 'Solo descripción' },
            ]);
        });
    });

    describe('fetchPatologias', () => {
        test('debería retornar datos mapeados correctamente', async () => {
            const patologiasMock = [
                { IdBiologico: '12345', DescripcionPatologia: 'COVID-19' },
                { IdBiologico: '67890', DescripcionPatologia: 'Influenza' },
            ];

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({
                    code: 200,
                    patologia: patologiasMock,
                }),
            } as Response);

            const result = await vaccinationService.fetchPatologias();
            expect(result).toEqual([
                { IdBiologico: '12345', DescripcionPatologia: 'COVID-19' },
                { IdBiologico: '67890', DescripcionPatologia: 'Influenza' },
            ]);
            
            expect(mockFetch).toHaveBeenCalledWith(
                'https://api.example.com/patologico',
                expect.objectContaining({
                    method: 'GET',
                    headers: { Accept: 'application/json' },
                    mode: 'cors',
                })
            );
        });

        test('debería manejar patologías con DescripcionPatologia undefined', async () => {
            const patologiasMock = [
                { IdBiologico: '12345', DescripcionPatologia: undefined },
                { IdBiologico: '67890' }, // Sin DescripcionPatologia
            ];

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({
                    code: 200,
                    patologia: patologiasMock,
                }),
            } as Response);

            const result = await vaccinationService.fetchPatologias();
            expect(result).toEqual([
                { IdBiologico: '12345', DescripcionPatologia: '' },
                { IdBiologico: '67890', DescripcionPatologia: '' },
            ]);
        });

        test('debería manejar patologías con DescripcionPatologia null', async () => {
            const patologiasMock = [
                { IdBiologico: '12345', DescripcionPatologia: null },
            ];

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({
                    code: 200,
                    patologia: patologiasMock,
                }),
            } as Response);

            const result = await vaccinationService.fetchPatologias();
            expect(result).toEqual([
                { IdBiologico: '12345', DescripcionPatologia: '' },
            ]);
        });

        test('debería retornar array vacío cuando response.ok es false', async () => {
            const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

            mockFetch.mockResolvedValue({
                ok: false,
                status: 500,
            } as Response);

            const result = await vaccinationService.fetchPatologias();
            expect(result).toEqual([]);
            expect(consoleWarnSpy).toHaveBeenCalledWith(
                'Error del servidor al obtener patologías: 500. Devolviendo array vacío.'
            );

            consoleWarnSpy.mockRestore();
        });

        test('debería retornar array vacío cuando code no es 200', async () => {
            const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({
                    code: 404,
                    message: 'Not found',
                }),
            } as Response);

            const result = await vaccinationService.fetchPatologias();
            expect(result).toEqual([]);
            expect(consoleWarnSpy).toHaveBeenCalledWith(
                'Estructura de respuesta inesperada para patologías:',
                { code: 404, message: 'Not found' }
            );

            consoleWarnSpy.mockRestore();
        });

        test('debería retornar array vacío cuando patologia no es array', async () => {
            const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({
                    code: 200,
                    patologia: null,
                }),
            } as Response);

            const result = await vaccinationService.fetchPatologias();
            expect(result).toEqual([]);
            expect(consoleWarnSpy).toHaveBeenCalledWith(
                'Estructura de respuesta inesperada para patologías:',
                { code: 200, patologia: null }
            );

            consoleWarnSpy.mockRestore();
        });

        test('debería retornar array vacío cuando patologia es undefined', async () => {
            const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({
                    code: 200,
                }),
            } as Response);

            const result = await vaccinationService.fetchPatologias();
            expect(result).toEqual([]);
            expect(consoleWarnSpy).toHaveBeenCalledWith(
                'Estructura de respuesta inesperada para patologías:',
                { code: 200 }
            );

            consoleWarnSpy.mockRestore();
        });

        test('debería retornar array vacío cuando patologia es string', async () => {
            const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({
                    code: 200,
                    patologia: 'string instead of array',
                }),
            } as Response);

            const result = await vaccinationService.fetchPatologias();
            expect(result).toEqual([]);
            expect(consoleWarnSpy).toHaveBeenCalledWith(
                'Estructura de respuesta inesperada para patologías:',
                { code: 200, patologia: 'string instead of array' }
            );

            consoleWarnSpy.mockRestore();
        });

        test('debería manejar errores de red y retornar array vacío', async () => {
            const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
            const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
            const networkError = new Error('Network failed');

            mockFetch.mockRejectedValue(networkError);

            const result = await vaccinationService.fetchPatologias();
            expect(result).toEqual([]);
            expect(consoleErrorSpy).toHaveBeenCalledWith(
                'Error en fetchPatologias:',
                networkError
            );
            expect(consoleWarnSpy).toHaveBeenCalledWith(
                'Devolviendo array vacío debido a error en fetchPatologias'
            );

            consoleErrorSpy.mockRestore();
            consoleWarnSpy.mockRestore();
        });

        test('debería manejar errores de JSON parsing', async () => {
            const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
            const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
            const jsonError = new Error('Invalid JSON');

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.reject(jsonError),
            } as Response);

            const result = await vaccinationService.fetchPatologias();
            expect(result).toEqual([]);
            expect(consoleErrorSpy).toHaveBeenCalledWith(
                'Error en fetchPatologias:',
                jsonError
            );
            expect(consoleWarnSpy).toHaveBeenCalledWith(
                'Devolviendo array vacío debido a error en fetchPatologias'
            );

            consoleErrorSpy.mockRestore();
            consoleWarnSpy.mockRestore();
        });

        test('debería manejar patologías con propiedades adicionales', async () => {
            const patologiasMock = [
                { 
                    IdBiologico: '12345', 
                    DescripcionPatologia: 'COVID-19',
                    PropiedadExtra: 'valor extra'
                },
            ];

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: () => Promise.resolve({
                    code: 200,
                    patologia: patologiasMock,
                }),
            } as Response);

            const result = await vaccinationService.fetchPatologias();
            expect(result).toEqual([
                { IdBiologico: '12345', DescripcionPatologia: 'COVID-19' },
            ]);
        });
    });
});
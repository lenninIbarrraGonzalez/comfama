// __tests__/services/vaccination.service.test.ts
import { vaccinationService } from './vaccination.service';
import { tokenUtils } from '../utils/token.utils';

// Mock de fetch global
global.fetch = jest.fn();

jest.mock('../constants/vaccination.constants', () => ({
    API_ENDPOINTS: {
        TOKEN: 'https://api.example.com/token',
        BIOLOGICO: 'https://api.example.com/biologico',
        CONSULTAR: 'https://api.example.com/consultar',
        SEDE: 'https://api.example.com/sede',
        PATOLOGICO: 'https://api.example.com/patologico',
    },
    API_CONFIG: {
        API_KEY: 'test-api-key-12345',
        ORIGIN: 'https://test-origin.com',
    },
    VACCINATION_CONFIG: {
        SESSION_STORAGE_KEY: 'vaccination_token',
        TOKEN_DURATION_MINUTES: 3,
        TOKEN_MARGIN_SECONDS: 30,
        INITIAL_COD_MAT_SIEPS: '12345',
    },
}));

// Mock de tokenUtils
jest.mock('../utils/token.utils', () => ({
    tokenUtils: {
        getFromSession: jest.fn(),
        saveToSession: jest.fn(),
        isValid: jest.fn(),
        createTokenInfo: jest.fn(),
    },
}));

describe('VaccinationService - Comprehensive Coverage Tests', () => {
    let mockFetch: jest.MockedFunction<typeof fetch>;
    let mockTokenUtils: jest.Mocked<typeof tokenUtils>;

    beforeEach(() => {
        mockFetch = fetch as jest.MockedFunction<typeof fetch>;
        mockTokenUtils = tokenUtils as jest.Mocked<typeof tokenUtils>;
        jest.clearAllMocks();
        // Reset the service instance state
        vaccinationService.setTokenInfo(null);
    });

    // TEST 1: Obtener nuevo token cuando no existe token válido
    test('debería obtener un nuevo token cuando no existe token válido', async () => {
        const nuevoToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
        const tokenInfo = {
            token: nuevoToken,
            expiraEn: Date.now() + 180000,
        };

        mockTokenUtils.getFromSession.mockReturnValue(null);
        mockTokenUtils.isValid.mockReturnValue(false);
        mockTokenUtils.createTokenInfo.mockReturnValue(tokenInfo);

        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () =>
                Promise.resolve({
                    data: {
                        id_token: nuevoToken,
                    },
                }),
        } as Response);

        const result = await vaccinationService.getTokenIfNecessary();

        expect(result).toBe(nuevoToken);
        expect(mockFetch).toHaveBeenCalledTimes(1);
        expect(mockTokenUtils.saveToSession).toHaveBeenCalledWith(tokenInfo);
    });

    // TEST 2: Usar token existente válido - caso cuando tokenInfo es null pero sessionStorage tiene token válido
    test('debería usar token válido del sessionStorage cuando tokenInfo es null', async () => {
        const tokenExistente =
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.existing.token';
        const tokenInfo = {
            token: tokenExistente,
            expiraEn: Date.now() + 180000,
        };

        // Simular que el servicio no tiene tokenInfo pero sessionStorage sí
        vaccinationService.setTokenInfo(null);
        mockTokenUtils.getFromSession.mockReturnValue(tokenInfo);
        mockTokenUtils.isValid.mockReturnValue(true);

        const result = await vaccinationService.getTokenIfNecessary();

        expect(result).toBe(tokenExistente);
        expect(mockFetch).not.toHaveBeenCalled(); // No debería hacer llamada HTTP
        expect(vaccinationService.getTokenInfo()).toEqual(tokenInfo);
    });

    // TEST 3: Token existente pero diferente al almacenado en el servicio
    test('debería actualizar tokenInfo cuando el token del sessionStorage es diferente', async () => {
        const tokenAntiguo = 'token-antiguo';
        const tokenNuevo = 'token-nuevo-del-session';
        const tokenInfoAntiguo = {
            token: tokenAntiguo,
            expiraEn: Date.now() + 180000,
        };
        const tokenInfoNuevo = {
            token: tokenNuevo,
            expiraEn: Date.now() + 180000,
        };

        // Simular que el servicio tiene un token diferente al del sessionStorage
        vaccinationService.setTokenInfo(tokenInfoAntiguo);
        mockTokenUtils.getFromSession.mockReturnValue(tokenInfoNuevo);
        mockTokenUtils.isValid.mockReturnValue(true);

        const result = await vaccinationService.getTokenIfNecessary();

        expect(result).toBe(tokenNuevo);
        expect(vaccinationService.getTokenInfo()).toEqual(tokenInfoNuevo);
        expect(mockFetch).not.toHaveBeenCalled();
    });

    // TEST 4: Error HTTP 400/500 en obtención de token
    test('debería manejar error HTTP en obtención de token', async () => {
        mockTokenUtils.getFromSession.mockReturnValue(null);
        mockTokenUtils.isValid.mockReturnValue(false);

        mockFetch.mockResolvedValue({
            ok: false,
            status: 401,
        } as Response);

        await expect(vaccinationService.getTokenIfNecessary()).rejects.toThrow(
            'Error al obtener el token'
        );
    });

    // TEST 5: Obtener biológicos exitosamente
    test('debería obtener datos de biológicos correctamente', async () => {
        const biologicosMock = [
            {
                IdBiologico: '12345',
                Descripcion: 'Vacuna COVID-19',
            },
            {
                IdBiologico: '67890',
                Descripcion: 'Vacuna Influenza',
            },
        ];

        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () =>
                Promise.resolve({
                    biologico: biologicosMock,
                }),
        } as Response);

        const result = await vaccinationService.fetchBiologicos();

        expect(result).toEqual(biologicosMock);
        expect(mockFetch).toHaveBeenCalledWith(
            'https://api.example.com/biologico',
            expect.objectContaining({
                method: 'GET',
                headers: { Accept: 'application/json' },
                mode: 'cors',
            })
        );
    });

    // TEST 6: Error HTTP en fetchBiologicos
    test('debería manejar errores HTTP en fetchBiologicos', async () => {
        mockFetch.mockResolvedValue({
            ok: false,
            status: 500,
        } as Response);

        await expect(vaccinationService.fetchBiologicos()).rejects.toThrow(
            'Error al obtener los datos de Biologico'
        );
    });

    // TEST 7: Respuesta vacía de biológicos
    test('debería manejar respuesta vacía de biológicos correctamente', async () => {
        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () => Promise.resolve({ biologico: null }),
        } as Response);

        const result = await vaccinationService.fetchBiologicos();
        expect(result).toEqual([]);
    });

    // TEST 8: Obtener sedes exitosamente
    test('debería obtener datos de sedes correctamente', async () => {
        const sedesMock = [
            {
                IdSede: '001',
                Descripcion: 'Sede Central',
            },
            {
                IdSede: '002',
                Descripcion: 'Sede Norte',
            },
        ];

        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () =>
                Promise.resolve({
                    sede: sedesMock,
                }),
        } as Response);

        const result = await vaccinationService.fetchSedes();

        expect(result).toEqual(sedesMock);
        expect(mockFetch).toHaveBeenCalledWith(
            'https://api.example.com/sede',
            expect.objectContaining({
                method: 'GET',
                headers: { Accept: 'application/json' },
                mode: 'cors',
            })
        );
    });

    // TEST 9: Error HTTP en fetchSedes
    test('debería manejar errores HTTP en fetchSedes', async () => {
        mockFetch.mockResolvedValue({
            ok: false,
            status: 404,
        } as Response);

        await expect(vaccinationService.fetchSedes()).rejects.toThrow(
            'Error al obtener los datos de Sede'
        );
    });

    // TEST 10: Respuesta vacía de sedes
    test('debería manejar respuesta vacía de sedes correctamente', async () => {
        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () => Promise.resolve({ sede: null }),
        } as Response);

        const result = await vaccinationService.fetchSedes();
        expect(result).toEqual([]);
    });

    // TEST 11: Obtener vacunas con token válido
    test('debería obtener datos de vacunas con token válido existente', async () => {
        const tokenExistente = 'valid-token';
        const tokenInfo = {
            token: tokenExistente,
            expiraEn: Date.now() + 180000,
        };
        const codMatSieps = '12345';
        const vacunasMock = [
            {
                id: '1',
                nombre: 'COVID-19 Primera Dosis',
                fecha: '2024-01-15',
            },
        ];

        mockTokenUtils.getFromSession.mockReturnValue(tokenInfo);
        mockTokenUtils.isValid.mockReturnValue(true);

        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () =>
                Promise.resolve({
                    RESPONSE: vacunasMock,
                }),
        } as Response);

        const result = await vaccinationService.fetchVacunas(codMatSieps);

        expect(result).toEqual(vacunasMock);
        const expectedUrl = `https://api.example.com/consultar?COD_MAT_SIEPS=${codMatSieps}&Token=${tokenExistente}`;
        expect(mockFetch).toHaveBeenCalledWith(
            expectedUrl,
            expect.objectContaining({
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    Authorization: `Bearer ${tokenExistente}`,
                },
                mode: 'cors',
            })
        );
    });

    // TEST 12: Error HTTP en fetchVacunas
    test('debería manejar errores HTTP en fetchVacunas', async () => {
        const tokenExistente = 'valid-token';
        const tokenInfo = {
            token: tokenExistente,
            expiraEn: Date.now() + 180000,
        };
        const codMatSieps = '12345';

        mockTokenUtils.getFromSession.mockReturnValue(tokenInfo);
        mockTokenUtils.isValid.mockReturnValue(true);

        mockFetch.mockResolvedValue({
            ok: false,
            status: 403,
        } as Response);

        await expect(
            vaccinationService.fetchVacunas(codMatSieps)
        ).rejects.toThrow('Error en la consulta: 403');
    });

    // TEST 13: Respuesta vacía de vacunas
    test('debería manejar respuesta vacía de vacunas correctamente', async () => {
        const tokenExistente = 'valid-token';
        const tokenInfo = {
            token: tokenExistente,
            expiraEn: Date.now() + 180000,
        };
        const codMatSieps = '12345';

        mockTokenUtils.getFromSession.mockReturnValue(tokenInfo);
        mockTokenUtils.isValid.mockReturnValue(true);

        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () => Promise.resolve({}), // Sin RESPONSE
        } as Response);

        const result = await vaccinationService.fetchVacunas(codMatSieps);
        expect(result).toEqual([]);
    });

    // TEST 14: Error de red en obtención de token
    test('debería manejar errores de red en obtención de token', async () => {
        mockTokenUtils.getFromSession.mockReturnValue(null);
        mockTokenUtils.isValid.mockReturnValue(false);

        mockFetch.mockRejectedValue(new Error('Network connection failed'));

        await expect(vaccinationService.getTokenIfNecessary()).rejects.toThrow(
            'Error al obtener el token: Network connection failed'
        );
    });

    // TEST 15: Métodos setTokenInfo y getTokenInfo
    test('debería permitir establecer y obtener tokenInfo', () => {
        const tokenInfo = {
            token: 'test-token',
            expiraEn: Date.now() + 180000,
        };

        vaccinationService.setTokenInfo(tokenInfo);
        expect(vaccinationService.getTokenInfo()).toEqual(tokenInfo);

        vaccinationService.setTokenInfo(null);
        expect(vaccinationService.getTokenInfo()).toBeNull();
    });

    // TEST 16: fetchVacunas necesita obtener nuevo token
    test('debería obtener nuevo token antes de consultar vacunas cuando no hay token válido', async () => {
        const nuevoToken = 'nuevo-token-para-vacunas';
        const tokenInfo = {
            token: nuevoToken,
            expiraEn: Date.now() + 180000,
        };
        const codMatSieps = '67890';
        const vacunasMock = [{ id: '1', nombre: 'Test Vaccine' }];

        // Mock para getTokenIfNecessary
        mockTokenUtils.getFromSession.mockReturnValue(null);
        mockTokenUtils.isValid.mockReturnValue(false);
        mockTokenUtils.createTokenInfo.mockReturnValue(tokenInfo);

        // Primera llamada para obtener token, segunda para obtener vacunas
        mockFetch
            .mockResolvedValueOnce({
                ok: true,
                status: 200,
                json: () => Promise.resolve({ data: { id_token: nuevoToken } }),
            } as Response)
            .mockResolvedValueOnce({
                ok: true,
                status: 200,
                json: () => Promise.resolve({ RESPONSE: vacunasMock }),
            } as Response);

        const result = await vaccinationService.fetchVacunas(codMatSieps);

        expect(result).toEqual(vacunasMock);
        expect(mockFetch).toHaveBeenCalledTimes(2); // Una para token, otra para vacunas
        expect(mockTokenUtils.saveToSession).toHaveBeenCalledWith(tokenInfo);
    });

    // TEST 17: fetchPatologias - caso exitoso
    test('debería obtener datos de patologías correctamente', async () => {
        const patologiasMock = [
            {
                IdBiologico: '12345',
                DescripcionPatologia: 'COVID-19',
            },
            {
                IdBiologico: '67890',
                DescripcionPatologia: 'Influenza',
            },
        ];

        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () =>
                Promise.resolve({
                    code: 200,
                    patologia: patologiasMock,
                }),
        } as Response);

        const result = await vaccinationService.fetchPatologias();

        expect(result).toEqual([
            {
                IdBiologico: '12345',
                DescripcionPatologia: 'COVID-19',
            },
            {
                IdBiologico: '67890',
                DescripcionPatologia: 'Influenza',
            },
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

    // TEST 18: fetchPatologias - caso con DescripcionPatologia undefined
    test('debería manejar patologías con DescripcionPatologia undefined', async () => {
        const patologiasMock = [
            {
                IdBiologico: '12345',
                DescripcionPatologia: undefined, // Sin descripción
            },
            {
                IdBiologico: '67890',
                // Sin DescripcionPatologia
            },
        ];

        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () =>
                Promise.resolve({
                    code: 200,
                    patologia: patologiasMock,
                }),
        } as Response);

        const result = await vaccinationService.fetchPatologias();

        expect(result).toEqual([
            {
                IdBiologico: '12345',
                DescripcionPatologia: '',
            },
            {
                IdBiologico: '67890',
                DescripcionPatologia: '',
            },
        ]);
    });

    // TEST 19: fetchPatologias - error HTTP (CORREGIDO)
    test('debería manejar errores HTTP en fetchPatologias devolviendo array vacío', async () => {
        const consoleWarnSpy = jest
            .spyOn(console, 'warn')
            .mockImplementation(() => {});

        mockFetch.mockResolvedValue({
            ok: false,
            status: 500,
        } as Response);

        // Ahora esperamos que devuelva array vacío en lugar de lanzar excepción
        const result = await vaccinationService.fetchPatologias();

        expect(result).toEqual([]);
        expect(consoleWarnSpy).toHaveBeenCalledWith(
            'Error del servidor al obtener patologías: 500. Devolviendo array vacío.'
        );

        consoleWarnSpy.mockRestore();
    });

    // TEST 20: fetchPatologias - respuesta con code diferente a 200
    test('debería manejar respuesta con code diferente a 200 en fetchPatologias', async () => {
        const consoleSpy = jest
            .spyOn(console, 'warn')
            .mockImplementation(() => {});

        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () =>
                Promise.resolve({
                    code: 404,
                    message: 'Not found',
                }),
        } as Response);

        const result = await vaccinationService.fetchPatologias();

        expect(result).toEqual([]);
        expect(consoleSpy).toHaveBeenCalledWith(
            'Estructura de respuesta inesperada para patologías:',
            { code: 404, message: 'Not found' }
        );

        consoleSpy.mockRestore();
    });

    // TEST 21: fetchPatologias - respuesta sin array de patología
    test('debería manejar respuesta sin array de patología', async () => {
        const consoleSpy = jest
            .spyOn(console, 'warn')
            .mockImplementation(() => {});

        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () =>
                Promise.resolve({
                    code: 200,
                    patologia: null, // Sin array
                }),
        } as Response);

        const result = await vaccinationService.fetchPatologias();

        expect(result).toEqual([]);
        expect(consoleSpy).toHaveBeenCalledWith(
            'Estructura de respuesta inesperada para patologías:',
            { code: 200, patologia: null }
        );

        consoleSpy.mockRestore();
    });

    // TEST 22: fetchPatologias - error de red/catch (CORREGIDO)
    test('debería manejar errores de red en fetchPatologias devolviendo array vacío', async () => {
        const consoleErrorSpy = jest
            .spyOn(console, 'error')
            .mockImplementation(() => {});
        const consoleWarnSpy = jest
            .spyOn(console, 'warn')
            .mockImplementation(() => {});
        const networkError = new Error('Network failed');

        mockFetch.mockRejectedValue(networkError);

        // Ahora esperamos que devuelva array vacío en lugar de lanzar excepción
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

    // TEST 23: fetchPatologias - estructura de respuesta completamente inesperada
    test('debería manejar estructura de respuesta completamente inesperada en fetchPatologias', async () => {
        const consoleSpy = jest
            .spyOn(console, 'warn')
            .mockImplementation(() => {});

        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () =>
                Promise.resolve({
                    // Sin code, sin patologia
                    data: 'unexpected format',
                }),
        } as Response);

        const result = await vaccinationService.fetchPatologias();

        expect(result).toEqual([]);
        expect(consoleSpy).toHaveBeenCalledWith(
            'Estructura de respuesta inesperada para patologías:',
            { data: 'unexpected format' }
        );

        consoleSpy.mockRestore();
    });
});

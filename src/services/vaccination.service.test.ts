// __tests__/services/vaccination.service.test.ts
import { vaccinationService } from './vaccination.service';

// Mock de fetch global
(global as any).fetch = jest.fn();

jest.mock('../constants/vaccination.constants', () => ({
    API_ENDPOINTS: {
        BIOLOGICO: 'https://api.example.com/biologico',
        CONSULTAR: 'https://api.example.com/consultar',
        SEDE: 'https://api.example.com/sede',
        PATOLOGICO: 'https://api.example.com/patologico',
    },
    VACCINATION_CONFIG: {
        INITIAL_COD_MAT_SIEPS: '12345',
    },
}));

describe('VaccinationService - Sin token', () => {
    let mockFetch: jest.MockedFunction<typeof fetch>;

    beforeEach(() => {
        mockFetch = fetch as jest.MockedFunction<typeof fetch>;
        jest.clearAllMocks();
    });

    test('fetchBiologicos retorna datos mapeados', async () => {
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

    test('fetchSedes retorna datos mapeados', async () => {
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

    test('fetchVacunas construye URL sin Authorization', async () => {
        const codMatSieps = '12345';
        const vacunasMock = [
            {
                id: '1',
                nombre: 'COVID-19 Primera Dosis',
                fecha: '2024-01-15',
            },
        ];

        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () => Promise.resolve({ RESPONSE: vacunasMock }),
        } as Response);

        const result = await vaccinationService.fetchVacunas(codMatSieps);
        expect(result).toEqual(vacunasMock);

        const expectedUrl = `https://api.example.com/consultar?COD_MAT_SIEPS=${codMatSieps}`;
        expect(mockFetch).toHaveBeenCalledWith(
            expectedUrl,
            expect.objectContaining({
                method: 'GET',
                headers: { Accept: 'application/json' },
                mode: 'cors',
            })
        );
    });

    test('fetchPatologias tolera error http retornando []', async () => {
        mockFetch.mockResolvedValue({ ok: false, status: 500 } as Response);
        const result = await vaccinationService.fetchPatologias();
        expect(result).toEqual([]);
    });
});

/* eslint-disable no-undef */
import 'whatwg-fetch';
import '@testing-library/jest-dom';

// Mock para sessionStorage
const mockSessionStorage = {
    getItem: jest.fn(),
    setItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
};

Object.defineProperty(window, 'sessionStorage', {
    value: mockSessionStorage,
    writable: true,
});

// Polyfill completo para matchMedia (para resolver el error)
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // Métodos legacy
    removeListener: jest.fn(), // Métodos legacy
    addEventListener: jest.fn(), // Métodos modernos
    removeEventListener: jest.fn(), // Métodos modernos
    dispatchEvent: jest.fn(), // Métodos modernos
  })),
});

// También define matchMedia en el scope global para mayor compatibilidad
global.matchMedia = global.matchMedia || function () {
  return {
    matches: false,
    media: '',
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  };
};

// Mock global para fetch
global.fetch = jest.fn(() =>
    Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve({}),
    })
);

// Limpiar mocks antes de cada prueba
beforeEach(() => {
    if (global.fetch.mockClear) {
        global.fetch.mockClear();
    }
    // Limpiar también el mock de sessionStorage
    mockSessionStorage.getItem.mockClear();
    mockSessionStorage.setItem.mockClear();
    mockSessionStorage.removeItem.mockClear();
    mockSessionStorage.clear.mockClear();
    
    // Resetear matchMedia mock si es necesario
    if (window.matchMedia.mockClear) {
        window.matchMedia.mockClear();
    }
});
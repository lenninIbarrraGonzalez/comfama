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

// Mock global para fetch si necesitas más control
global.fetch = jest.fn(() =>
    Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve({}),
    })
);

beforeEach(() => {
    if (global.fetch.mockClear) {
        global.fetch.mockClear();
    }
});

import { TokenInfo } from '../types/vaccination.types';
import { VACCINATION_CONFIG } from '../constants/vaccination.constants';

export const tokenUtils = {
    getFromSession: (): TokenInfo | null => {
        try {
            const tokenGuardado = sessionStorage.getItem(
                VACCINATION_CONFIG.SESSION_STORAGE_KEY
            );
            if (tokenGuardado) {
                return JSON.parse(tokenGuardado) as TokenInfo;
            }
        } catch (error) {
            sessionStorage.removeItem(VACCINATION_CONFIG.SESSION_STORAGE_KEY);
        }
        return null;
    },

    saveToSession: (tokenInfo: TokenInfo): void => {
        try {
            sessionStorage.setItem(
                VACCINATION_CONFIG.SESSION_STORAGE_KEY,
                JSON.stringify(tokenInfo)
            );
        } catch (error) {
            console.error('Error al guardar token en sessionStorage:', error);
        }
    },

    isValid: (tokenInfo: TokenInfo | null): boolean => {
        if (!tokenInfo) return false;
        const ahora = Date.now();
        const margenSeguridad = VACCINATION_CONFIG.TOKEN_MARGIN_SECONDS * 1000;
        return tokenInfo.expiraEn > ahora + margenSeguridad;
    },

    createTokenInfo: (token: string): TokenInfo => ({
        token,
        expiraEn:
            Date.now() + VACCINATION_CONFIG.TOKEN_DURATION_MINUTES * 60 * 1000,
    }),
};

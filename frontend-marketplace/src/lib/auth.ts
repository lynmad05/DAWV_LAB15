import Cookies from 'js-cookie';
import { User } from '@/types/product';

export const getToken = (): string | null => {
    return Cookies.get('token') || null;
};

export const getUser = (): User | null => {
    const raw = Cookies.get('user');
    if (!raw) return null;
    try { return JSON.parse(raw); } catch { return null; }
};

export const saveAuth = (token: string, user: User) => {
    Cookies.set('token', token, { expires: 1 });
    Cookies.set('user', JSON.stringify(user), { expires: 1 });
};

export const clearAuth = () => {
    Cookies.remove('token');
    Cookies.remove('user');
};

export const isAdmin = (): boolean => {
    return getUser()?.rol === 'ADMIN';
};
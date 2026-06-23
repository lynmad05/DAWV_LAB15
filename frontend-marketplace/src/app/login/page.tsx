'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { saveAuth } from '@/lib/auth';
import { ApiResponse, AuthResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function LoginPage() {
    const router = useRouter();
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data: ApiResponse<AuthResponse> = await res.json();
            if (data.success) {
                saveAuth(data.data.token, data.data.user);
                router.push('/');
                router.refresh();
            } else {
                setError(data.message || 'Credenciales incorrectas');
            }
        } catch {
            setError('No se pudo conectar con el servidor');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center',
            justifyContent: 'center', padding: '24px', background: '#F5F5F7',
        }}>
            <div style={{ width: '100%', maxWidth: 400 }}>

                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: 32 }}>
                    <div style={{
                        width: 56, height: 56, borderRadius: 16, background: '#0071E3',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white', fontSize: 22, fontWeight: 700, margin: '0 auto 16px',
                    }}>M</div>
                    <h1 style={{ fontSize: 26, fontWeight: 700, color: '#1D1D1F', marginBottom: 6 }}>Bienvenido</h1>
                    <p style={{ fontSize: 14, color: '#6E6E73' }}>Ingresa a tu cuenta de MiniMarket</p>
                </div>

                {/* Card */}
                <div style={{
                    background: 'white', borderRadius: 18, padding: 32,
                    boxShadow: '0 2px 20px rgba(0,0,0,0.08)', border: '1px solid #E5E5EA',
                }}>
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#3C3C43', marginBottom: 6 }}>
                                Correo electrónico
                            </label>
                            <input
                                type="email" required placeholder="tu@email.com"
                                value={form.email}
                                onChange={e => setForm({ ...form, email: e.target.value })}
                                style={{
                                    width: '100%', padding: '11px 14px', borderRadius: 10,
                                    border: '1px solid #D1D1D6', fontSize: 14, outline: 'none',
                                    fontFamily: 'Inter, sans-serif', color: '#1D1D1F', background: '#FAFAFA',
                                }}
                                onFocus={e => e.target.style.borderColor = '#0071E3'}
                                onBlur={e => e.target.style.borderColor = '#D1D1D6'}
                            />
                        </div>

                        <div style={{ marginBottom: 20 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#3C3C43', marginBottom: 6 }}>
                                Contraseña
                            </label>
                            <input
                                type="password" required placeholder="••••••••"
                                value={form.password}
                                onChange={e => setForm({ ...form, password: e.target.value })}
                                style={{
                                    width: '100%', padding: '11px 14px', borderRadius: 10,
                                    border: '1px solid #D1D1D6', fontSize: 14, outline: 'none',
                                    fontFamily: 'Inter, sans-serif', color: '#1D1D1F', background: '#FAFAFA',
                                }}
                                onFocus={e => e.target.style.borderColor = '#0071E3'}
                                onBlur={e => e.target.style.borderColor = '#D1D1D6'}
                            />
                        </div>

                        {error && (
                            <div style={{
                                background: '#FFF2F2', border: '1px solid #FFD0D0',
                                borderRadius: 10, padding: '10px 14px', marginBottom: 16,
                                fontSize: 13, color: '#FF3B30',
                            }}>{error}</div>
                        )}

                        <button
                            type="submit" disabled={loading}
                            style={{
                                width: '100%', padding: '12px', borderRadius: 10,
                                background: loading ? '#5AA3F0' : '#0071E3',
                                color: 'white', fontSize: 15, fontWeight: 600,
                                border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                                fontFamily: 'Inter, sans-serif', transition: 'background 0.2s',
                            }}
                        >
                            {loading ? 'Ingresando...' : 'Ingresar'}
                        </button>
                    </form>
                </div>

                <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: '#6E6E73' }}>
                    ¿No tienes cuenta?{' '}
                    <Link href="/register" style={{ color: '#0071E3', fontWeight: 500, textDecoration: 'none' }}>
                        Regístrate
                    </Link>
                </p>
            </div>
        </div>
    );
}
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const inputStyle = {
    width: '100%', padding: '11px 14px', borderRadius: 10,
    border: '1px solid #D1D1D6', fontSize: 14, outline: 'none',
    fontFamily: 'Inter, sans-serif', color: '#1D1D1F', background: '#FAFAFA',
};

export default function RegisterPage() {
    const router = useRouter();
    const [form, setForm] = useState({ nombre: '', email: '', password: '', rol: 'CUSTOMER' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data: ApiResponse<unknown> = await res.json();
            if (data.success) {
                router.push('/login');
            } else {
                setError(data.message || 'Error al registrarse');
            }
        } catch {
            setError('No se pudo conectar con el servidor');
        } finally {
            setLoading(false);
        }
    };

    const field = (label: string, key: keyof typeof form, type = 'text', placeholder = '') => (
        <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#3C3C43', marginBottom: 6 }}>
                {label}
            </label>
            <input
                type={type} required placeholder={placeholder}
                value={form[key]}
                onChange={e => setForm({ ...form, [key]: e.target.value })}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#0071E3'}
                onBlur={e => e.target.style.borderColor = '#D1D1D6'}
            />
        </div>
    );

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center',
            justifyContent: 'center', padding: '24px', background: '#F5F5F7',
        }}>
            <div style={{ width: '100%', maxWidth: 400 }}>

                <div style={{ textAlign: 'center', marginBottom: 32 }}>
                    <div style={{
                        width: 56, height: 56, borderRadius: 16, background: '#0071E3',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white', fontSize: 22, fontWeight: 700, margin: '0 auto 16px',
                    }}>M</div>
                    <h1 style={{ fontSize: 26, fontWeight: 700, color: '#1D1D1F', marginBottom: 6 }}>Crear cuenta</h1>
                    <p style={{ fontSize: 14, color: '#6E6E73' }}>Únete a MiniMarket hoy</p>
                </div>

                <div style={{
                    background: 'white', borderRadius: 18, padding: 32,
                    boxShadow: '0 2px 20px rgba(0,0,0,0.08)', border: '1px solid #E5E5EA',
                }}>
                    <form onSubmit={handleSubmit}>
                        {field('Nombre completo', 'nombre', 'text', 'Tu nombre')}
                        {field('Correo electrónico', 'email', 'email', 'tu@email.com')}
                        {field('Contraseña', 'password', 'password', 'Mínimo 6 caracteres')}

                        <div style={{ marginBottom: 20 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#3C3C43', marginBottom: 6 }}>
                                Tipo de cuenta
                            </label>
                            <select
                                value={form.rol}
                                onChange={e => setForm({ ...form, rol: e.target.value })}
                                style={{ ...inputStyle, cursor: 'pointer' }}
                            >
                                <option value="CUSTOMER">Cliente</option>
                                <option value="ADMIN">Administrador</option>
                            </select>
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
                                fontFamily: 'Inter, sans-serif',
                            }}
                        >
                            {loading ? 'Creando cuenta...' : 'Crear cuenta'}
                        </button>
                    </form>
                </div>

                <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: '#6E6E73' }}>
                    ¿Ya tienes cuenta?{' '}
                    <Link href="/login" style={{ color: '#0071E3', fontWeight: 500, textDecoration: 'none' }}>
                        Ingresar
                    </Link>
                </p>
            </div>
        </div>
    );
}
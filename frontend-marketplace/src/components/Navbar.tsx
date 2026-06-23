'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getUser, clearAuth } from '@/lib/auth';
import { User } from '@/types/product';

export default function Navbar() {
    const router = useRouter();
    const pathname = usePathname();
    const [user, setUser] = useState<User | null>(null);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        setUser(getUser());
    }, [pathname]);

    const handleLogout = () => {
        clearAuth();
        setUser(null);
        router.push('/login');
    };

    return (
        <nav style={{
            background: 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid #E5E5EA',
            position: 'sticky',
            top: 0,
            zIndex: 50,
        }}>
            <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>

                    {/* Logo */}
                    <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
                        <div style={{
                            width: 28, height: 28, borderRadius: 8,
                            background: '#0071E3', display: 'flex',
                            alignItems: 'center', justifyContent: 'center',
                            color: 'white', fontSize: 13, fontWeight: 700,
                        }}>M</div>
                        <span style={{ fontWeight: 700, fontSize: 17, color: '#1D1D1F' }}>
                            Mini<span style={{ color: '#0071E3' }}>Market</span>
                        </span>
                    </Link>

                    {/* Desktop links */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="hidden-mobile">
                        <Link href="/" style={{
                            fontSize: 14, fontWeight: 500, textDecoration: 'none',
                            color: pathname === '/' ? '#0071E3' : '#6E6E73',
                        }}>Tienda</Link>
                        {user?.rol === 'ADMIN' && (
                            <Link href="/admin" style={{
                                fontSize: 14, fontWeight: 500, textDecoration: 'none',
                                color: pathname.startsWith('/admin') ? '#0071E3' : '#6E6E73',
                            }}>Admin</Link>
                        )}
                    </div>

                    {/* Auth */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} className="hidden-mobile">
                        {user ? (
                            <>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <div style={{
                                        width: 32, height: 32, borderRadius: '50%',
                                        background: '#0071E3', display: 'flex',
                                        alignItems: 'center', justifyContent: 'center',
                                        color: 'white', fontSize: 13, fontWeight: 600,
                                    }}>
                                        {user.nombre.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <p style={{ fontSize: 13, fontWeight: 600, color: '#1D1D1F', lineHeight: 1.2 }}>{user.nombre}</p>
                                        <p style={{ fontSize: 11, color: '#0071E3' }}>{user.rol}</p>
                                    </div>
                                </div>
                                <button onClick={handleLogout} style={{
                                    fontSize: 13, padding: '6px 14px', borderRadius: 8,
                                    border: '1px solid #D1D1D6', background: 'white',
                                    color: '#6E6E73', cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                                }}>Salir</button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" style={{
                                    fontSize: 14, color: '#0071E3', textDecoration: 'none', fontWeight: 500,
                                }}>Ingresar</Link>
                                <Link href="/register" style={{
                                    fontSize: 14, background: '#0071E3', color: 'white',
                                    padding: '8px 16px', borderRadius: 8, textDecoration: 'none', fontWeight: 500,
                                }}>Registrarse</Link>
                            </>
                        )}
                    </div>

                    {/* Mobile burger */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'none' }}
                        className="show-mobile"
                    >
                        <div style={{ width: 22, height: 2, background: '#1D1D1F', marginBottom: 5, borderRadius: 2 }} />
                        <div style={{ width: 22, height: 2, background: '#1D1D1F', marginBottom: 5, borderRadius: 2 }} />
                        <div style={{ width: 22, height: 2, background: '#1D1D1F', borderRadius: 2 }} />
                    </button>
                </div>

                {/* Mobile menu */}
                {menuOpen && (
                    <div style={{ borderTop: '1px solid #E5E5EA', padding: '16px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <Link href="/" onClick={() => setMenuOpen(false)} style={{ fontSize: 15, color: '#1D1D1F', textDecoration: 'none' }}>Tienda</Link>
                        {user?.rol === 'ADMIN' && (
                            <Link href="/admin" onClick={() => setMenuOpen(false)} style={{ fontSize: 15, color: '#1D1D1F', textDecoration: 'none' }}>Admin</Link>
                        )}
                        {user ? (
                            <button onClick={handleLogout} style={{ fontSize: 15, color: '#FF3B30', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'Inter, sans-serif' }}>
                                Cerrar sesión
                            </button>
                        ) : (
                            <>
                                <Link href="/login" style={{ fontSize: 15, color: '#0071E3', textDecoration: 'none' }}>Ingresar</Link>
                                <Link href="/register" style={{ fontSize: 15, color: '#0071E3', textDecoration: 'none' }}>Registrarse</Link>
                            </>
                        )}
                    </div>
                )}
            </div>

            <style>{`
                @media (max-width: 768px) {
                    .hidden-mobile { display: none !important; }
                    .show-mobile { display: block !important; }
                }
            `}</style>
        </nav>
    );
}
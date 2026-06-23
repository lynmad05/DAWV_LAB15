'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getToken } from '@/lib/auth';
import { Product, Category, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const inputStyle: React.CSSProperties = {
    width: '100%', padding: '10px 14px', borderRadius: 10,
    border: '1px solid #D1D1D6', fontSize: 14, outline: 'none',
    fontFamily: 'Inter, sans-serif', color: '#1D1D1F', background: '#FAFAFA',
    boxSizing: 'border-box',
};

export default function AdminPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [view, setView] = useState<'list' | 'new' | 'categories'>('list');
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ nombre: '', precio: '', descripcion: '', imageUrl: '', CategoryId: '' });
    const [catForm, setCatForm] = useState({ nombre: '' });

    const authHeaders = (): HeadersInit => ({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`,
    });

    const fetchProducts = async () => {
        const res = await fetch(`${API_URL}/products`);
        const data: ApiResponse<Product[]> = await res.json();
        if (data.success) setProducts(data.data);
    };

    const fetchCategories = async () => {
        const res = await fetch(`${API_URL}/categories`);
        const data: ApiResponse<Category[]> = await res.json();
        if (data.success) setCategories(data.data);
    };

    useEffect(() => { fetchProducts(); fetchCategories(); }, []);

    const handleCreateProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/products`, {
                method: 'POST', headers: authHeaders(),
                body: JSON.stringify({
                    nombre: formData.nombre, precio: Number(formData.precio),
                    descripcion: formData.descripcion,
                    imageUrl: formData.imageUrl || null,
                    CategoryId: formData.CategoryId ? Number(formData.CategoryId) : null,
                }),
            });
            const data = await res.json();
            if (data.success) {
                setFormData({ nombre: '', precio: '', descripcion: '', imageUrl: '', CategoryId: '' });
                setView('list'); fetchProducts();
            } else alert(data.message);
        } finally { setLoading(false); }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('¿Eliminar este producto?')) return;
        const res = await fetch(`${API_URL}/products/${id}`, { method: 'DELETE', headers: authHeaders() });
        const data = await res.json();
        if (data.success) fetchProducts();
    };

    const handleCreateCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch(`${API_URL}/categories`, {
            method: 'POST', headers: authHeaders(), body: JSON.stringify(catForm),
        });
        const data = await res.json();
        if (data.success) { setCatForm({ nombre: '' }); fetchCategories(); }
    };

    const handleDeleteCategory = async (id: number) => {
        if (!confirm('¿Eliminar categoría?')) return;
        await fetch(`${API_URL}/categories/${id}`, { method: 'DELETE', headers: authHeaders() });
        fetchCategories();
    };

    const pageStyle: React.CSSProperties = { minHeight: '100vh', background: '#F5F5F7', padding: '40px 24px' };
    const cardStyle: React.CSSProperties = { background: 'white', borderRadius: 16, border: '1px solid #E5E5EA', padding: 28 };

    // ── Nuevo producto ──
    if (view === 'new') return (
        <div style={pageStyle}>
            <div style={{ maxWidth: 560, margin: '0 auto' }}>
                <button onClick={() => setView('list')} style={{ fontSize: 14, color: '#0071E3', background: 'none', border: 'none', cursor: 'pointer', marginBottom: 24, fontFamily: 'Inter, sans-serif' }}>
                    ← Volver
                </button>
                <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1D1D1F', marginBottom: 24 }}>Nuevo producto</h1>
                <div style={cardStyle}>
                    <form onSubmit={handleCreateProduct}>
                        {([
                            { label: 'Nombre del producto', key: 'nombre', type: 'text', placeholder: 'Ej: Laptop ASUS', required: true },
                            { label: 'Precio (S/)', key: 'precio', type: 'number', placeholder: 'Ej: 1299.90', required: true },
                            { label: 'URL de imagen', key: 'imageUrl', type: 'text', placeholder: 'https://...imagen.jpg', required: false },
                        ] as const).map(f => (
                            <div key={f.key} style={{ marginBottom: 16 }}>
                                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#3C3C43', marginBottom: 6 }}>{f.label}</label>
                                <input type={f.type} required={f.required} placeholder={f.placeholder}
                                    value={formData[f.key]}
                                    onChange={e => setFormData({ ...formData, [f.key]: e.target.value })}
                                    style={inputStyle}
                                    onFocus={e => e.target.style.borderColor = '#0071E3'}
                                    onBlur={e => e.target.style.borderColor = '#D1D1D6'}
                                />
                            </div>
                        ))}
                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#3C3C43', marginBottom: 6 }}>Categoría</label>
                            <select value={formData.CategoryId} onChange={e => setFormData({ ...formData, CategoryId: e.target.value })}
                                style={{ ...inputStyle, cursor: 'pointer' }}>
                                <option value="">Sin categoría</option>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                            </select>
                        </div>
                        <div style={{ marginBottom: 20 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#3C3C43', marginBottom: 6 }}>Descripción</label>
                            <textarea placeholder="Descripción del producto..." rows={3}
                                value={formData.descripcion}
                                onChange={e => setFormData({ ...formData, descripcion: e.target.value })}
                                style={{ ...inputStyle, resize: 'vertical' }}
                                onFocus={e => e.target.style.borderColor = '#0071E3'}
                                onBlur={e => e.target.style.borderColor = '#D1D1D6'}
                            />
                        </div>
                        <button type="submit" disabled={loading} style={{
                            width: '100%', padding: 12, borderRadius: 10, background: '#0071E3',
                            color: 'white', fontSize: 15, fontWeight: 600, border: 'none',
                            cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'Inter, sans-serif',
                            opacity: loading ? 0.7 : 1,
                        }}>
                            {loading ? 'Guardando...' : 'Guardar producto'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );

    // ── Categorías ──
    if (view === 'categories') return (
        <div style={pageStyle}>
            <div style={{ maxWidth: 560, margin: '0 auto' }}>
                <button onClick={() => setView('list')} style={{ fontSize: 14, color: '#0071E3', background: 'none', border: 'none', cursor: 'pointer', marginBottom: 24, fontFamily: 'Inter, sans-serif' }}>
                    ← Volver
                </button>
                <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1D1D1F', marginBottom: 24 }}>Categorías</h1>
                <div style={{ ...cardStyle, marginBottom: 16 }}>
                    <form onSubmit={handleCreateCategory} style={{ display: 'flex', gap: 10 }}>
                        <input required placeholder="Nombre de la categoría..." value={catForm.nombre}
                            onChange={e => setCatForm({ nombre: e.target.value })}
                            style={{ ...inputStyle, flex: 1 }}
                            onFocus={e => e.target.style.borderColor = '#0071E3'}
                            onBlur={e => e.target.style.borderColor = '#D1D1D6'}
                        />
                        <button type="submit" style={{
                            padding: '10px 20px', borderRadius: 10, background: '#0071E3',
                            color: 'white', fontSize: 14, fontWeight: 600, border: 'none',
                            cursor: 'pointer', fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap',
                        }}>Agregar</button>
                    </form>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {categories.map(cat => (
                        <div key={cat.id} style={{
                            ...cardStyle, padding: '14px 20px',
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        }}>
                            <span style={{ fontSize: 14, fontWeight: 500, color: '#1D1D1F' }}>{cat.nombre}</span>
                            <button onClick={() => handleDeleteCategory(cat.id)} style={{
                                fontSize: 13, padding: '5px 12px', borderRadius: 8,
                                background: '#FFF2F2', color: '#FF3B30',
                                border: '1px solid #FFD0D0', cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                            }}>Eliminar</button>
                        </div>
                    ))}
                    {categories.length === 0 && (
                        <p style={{ textAlign: 'center', padding: 32, color: '#8E8E93', fontSize: 14 }}>No hay categorías aún</p>
                    )}
                </div>
            </div>
        </div>
    );

    // ── Lista ──
    return (
        <div style={pageStyle}>
            <div style={{ maxWidth: 1100, margin: '0 auto' }}>

                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
                    <div>
                        <p style={{ fontSize: 12, fontWeight: 600, color: '#0071E3', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4 }}>
                            Panel de administración
                        </p>
                        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#1D1D1F' }}>Productos</h1>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                        <button onClick={() => setView('categories')} style={{
                            padding: '10px 18px', borderRadius: 10, background: 'white',
                            border: '1px solid #D1D1D6', color: '#3C3C43', fontSize: 14,
                            fontWeight: 500, cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                        }}>Categorías</button>
                        <button onClick={() => setView('new')} style={{
                            padding: '10px 18px', borderRadius: 10, background: '#0071E3',
                            border: 'none', color: 'white', fontSize: 14,
                            fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                        }}>+ Nuevo producto</button>
                    </div>
                </div>

                {/* Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
                    {[
                        { label: 'Total productos', value: products.length },
                        { label: 'Categorías', value: categories.length },
                        { label: 'Precio promedio', value: products.length ? `S/ ${(products.reduce((a, b) => a + Number(b.precio), 0) / products.length).toFixed(0)}` : '—' },
                    ].map(stat => (
                        <div key={stat.label} style={{ ...cardStyle, padding: '20px 24px' }}>
                            <p style={{ fontSize: 12, color: '#8E8E93', marginBottom: 4 }}>{stat.label}</p>
                            <p style={{ fontSize: 26, fontWeight: 700, color: '#1D1D1F' }}>{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Tabla */}
                {products.length === 0 ? (
                    <div style={{ ...cardStyle, textAlign: 'center', padding: '60px 24px' }}>
                        <p style={{ fontSize: 40, marginBottom: 12 }}>📦</p>
                        <p style={{ fontSize: 16, fontWeight: 600, color: '#1D1D1F' }}>Sin productos aún</p>
                        <p style={{ fontSize: 14, color: '#8E8E93', marginTop: 4 }}>Crea el primero con el botón de arriba</p>
                    </div>
                ) : (
                    <div style={{ ...cardStyle, padding: 0, overflow: 'hidden' }}>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ background: '#F5F5F7', borderBottom: '1px solid #E5E5EA' }}>
                                        {['ID', 'Producto', 'Categoría', 'Precio', 'Acciones'].map(h => (
                                            <th key={h} style={{ padding: '12px 20px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: '#8E8E93', textTransform: 'uppercase', letterSpacing: 0.8 }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((p, i) => (
                                        <tr key={p.id} style={{ borderBottom: i < products.length - 1 ? '1px solid #F2F2F7' : 'none' }}>
                                            <td style={{ padding: '14px 20px', fontSize: 13, color: '#8E8E93', fontFamily: 'monospace' }}>#{p.id}</td>
                                            <td style={{ padding: '14px 20px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                                    <div style={{
                                                        width: 36, height: 36, borderRadius: 8, background: '#F5F5F7',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0,
                                                    }}>
                                                        {p.imageUrl
                                                            ? <img src={p.imageUrl} alt={p.nombre} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                            : <span style={{ fontSize: 18 }}>🛍️</span>}
                                                    </div>
                                                    <span style={{ fontSize: 14, fontWeight: 500, color: '#1D1D1F' }}>{p.nombre}</span>
                                                </div>
                                            </td>
                                            <td style={{ padding: '14px 20px' }}>
                                                {p.category
                                                    ? <span style={{ fontSize: 12, background: 'rgba(0,113,227,0.08)', color: '#0071E3', padding: '3px 10px', borderRadius: 20, fontWeight: 500 }}>{p.category.nombre}</span>
                                                    : <span style={{ color: '#C7C7CC', fontSize: 13 }}>—</span>}
                                            </td>
                                            <td style={{ padding: '14px 20px', fontSize: 15, fontWeight: 700, color: '#1D1D1F' }}>
                                                S/ {Number(p.precio).toFixed(2)}
                                            </td>
                                            <td style={{ padding: '14px 20px' }}>
                                                <div style={{ display: 'flex', gap: 8 }}>
                                                    <Link href={`/admin/edit/${p.id}`} style={{
                                                        fontSize: 13, padding: '5px 12px', borderRadius: 8,
                                                        background: 'rgba(0,113,227,0.08)', color: '#0071E3',
                                                        border: '1px solid rgba(0,113,227,0.15)', textDecoration: 'none', fontWeight: 500,
                                                    }}>Editar</Link>
                                                    <button onClick={() => handleDelete(p.id)} style={{
                                                        fontSize: 13, padding: '5px 12px', borderRadius: 8,
                                                        background: '#FFF2F2', color: '#FF3B30',
                                                        border: '1px solid #FFD0D0', cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                                                    }}>Eliminar</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
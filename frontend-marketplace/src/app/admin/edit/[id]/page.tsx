'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getToken } from '@/lib/auth';
import { Category, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const inputStyle: React.CSSProperties = {
    width: '100%', padding: '10px 14px', borderRadius: 10,
    border: '1px solid #D1D1D6', fontSize: 14, outline: 'none',
    fontFamily: 'Inter, sans-serif', color: '#1D1D1F', background: '#FAFAFA',
    boxSizing: 'border-box',
};

export default function EditProductPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id;

    const [form, setForm] = useState({ nombre: '', precio: '', descripcion: '', imageUrl: '', CategoryId: '' });
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetch(`${API_URL}/categories`)
            .then(r => r.json())
            .then((d: ApiResponse<Category[]>) => { if (d.success) setCategories(d.data); });

        if (!id) return;
        fetch(`${API_URL}/products/${id}`)
            .then(r => r.json())
            .then(data => {
                if (data.success) {
                    const p = data.data;
                    setForm({
                        nombre: p.nombre,
                        precio: p.precio,
                        descripcion: p.descripcion || '',
                        imageUrl: p.imageUrl || '',
                        CategoryId: p.CategoryId ? String(p.CategoryId) : '',
                    });
                }
            });
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/products/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${getToken()}`,
                },
                body: JSON.stringify({
                    nombre: form.nombre,
                    precio: Number(form.precio),
                    descripcion: form.descripcion,
                    imageUrl: form.imageUrl || null,
                    CategoryId: form.CategoryId ? Number(form.CategoryId) : null,
                }),
            });
            const data = await res.json();
            if (data.success) router.push('/admin');
            else alert(data.message || 'Error al actualizar');
        } catch {
            alert('No se pudo conectar con el servidor');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: '#F5F5F7', padding: '40px 24px' }}>
            <div style={{ maxWidth: 560, margin: '0 auto' }}>

                <button onClick={() => router.push('/admin')} style={{
                    fontSize: 14, color: '#0071E3', background: 'none', border: 'none',
                    cursor: 'pointer', marginBottom: 24, fontFamily: 'Inter, sans-serif',
                }}>← Volver</button>

                <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1D1D1F', marginBottom: 24 }}>
                    Editar producto
                </h1>

                <div style={{
                    background: 'white', borderRadius: 16, border: '1px solid #E5E5EA',
                    padding: 28, boxShadow: '0 2px 20px rgba(0,0,0,0.06)',
                }}>
                    <form onSubmit={handleSubmit}>
                        {([
                            { label: 'Nombre del producto', key: 'nombre', type: 'text', required: true },
                            { label: 'Precio (S/)', key: 'precio', type: 'number', required: true },
                            { label: 'URL de imagen', key: 'imageUrl', type: 'text', required: false },
                        ] as const).map(f => (
                            <div key={f.key} style={{ marginBottom: 16 }}>
                                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#3C3C43', marginBottom: 6 }}>
                                    {f.label}
                                </label>
                                <input
                                    type={f.type} required={f.required}
                                    value={form[f.key]}
                                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                                    style={inputStyle}
                                    onFocus={e => e.target.style.borderColor = '#0071E3'}
                                    onBlur={e => e.target.style.borderColor = '#D1D1D6'}
                                />
                            </div>
                        ))}

                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#3C3C43', marginBottom: 6 }}>
                                Categoría
                            </label>
                            <select value={form.CategoryId}
                                onChange={e => setForm({ ...form, CategoryId: e.target.value })}
                                style={{ ...inputStyle, cursor: 'pointer' }}>
                                <option value="">Sin categoría</option>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                            </select>
                        </div>

                        <div style={{ marginBottom: 24 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#3C3C43', marginBottom: 6 }}>
                                Descripción
                            </label>
                            <textarea rows={3} value={form.descripcion}
                                onChange={e => setForm({ ...form, descripcion: e.target.value })}
                                style={{ ...inputStyle, resize: 'vertical' }}
                                onFocus={e => e.target.style.borderColor = '#0071E3'}
                                onBlur={e => e.target.style.borderColor = '#D1D1D6'}
                            />
                        </div>

                        <button type="submit" disabled={loading} style={{
                            width: '100%', padding: 12, borderRadius: 10,
                            background: '#0071E3', color: 'white', fontSize: 15,
                            fontWeight: 600, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                            fontFamily: 'Inter, sans-serif', opacity: loading ? 0.7 : 1,
                        }}>
                            {loading ? 'Guardando...' : 'Actualizar producto'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
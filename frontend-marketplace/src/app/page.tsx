'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Product, Category, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function HomePage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [activeCategory, setActiveCategory] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_URL}/categories`)
            .then(r => r.json())
            .then((d: ApiResponse<Category[]>) => { if (d.success) setCategories(d.data); })
            .catch(() => {});
    }, []);

    useEffect(() => {
        setLoading(true);
        const url = activeCategory
            ? `${API_URL}/products?categoryId=${activeCategory}`
            : `${API_URL}/products`;
        fetch(url)
            .then(r => r.json())
            .then((d: ApiResponse<Product[]>) => { if (d.success) setProducts(d.data); })
            .catch(() => {})
            .finally(() => setLoading(false));
    }, [activeCategory]);

    return (
        <div style={{ background: '#F5F5F7', minHeight: '100vh' }}>

            {/* Hero */}
            <div style={{ background: 'white', borderBottom: '1px solid #E5E5EA', padding: '48px 24px' }}>
                <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                    <p style={{
                        fontSize: 12, fontWeight: 600, letterSpacing: 2,
                        color: '#0071E3', textTransform: 'uppercase', marginBottom: 12,
                    }}>Marketplace</p>
                    <h1 style={{ fontSize: 44, fontWeight: 700, color: '#1D1D1F', lineHeight: 1.1, marginBottom: 12 }}>
                        Descubre los mejores<br />
                        <span style={{ color: '#0071E3' }}>productos</span>
                    </h1>
                    <p style={{ fontSize: 16, color: '#6E6E73', maxWidth: 480 }}>
                        Explora nuestra selección curada de productos de calidad al mejor precio.
                    </p>
                </div>
            </div>

            <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>

                {/* Filtros */}
                {categories.length > 0 && (
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
                        {[{ id: null, nombre: 'Todos' }, ...categories].map(cat => (
                            <button
                                key={cat.id ?? 'all'}
                                onClick={() => setActiveCategory(cat.id)}
                                style={{
                                    padding: '8px 18px', borderRadius: 20, fontSize: 13, fontWeight: 500,
                                    border: '1px solid',
                                    borderColor: activeCategory === cat.id ? '#0071E3' : '#D1D1D6',
                                    background: activeCategory === cat.id ? '#0071E3' : 'white',
                                    color: activeCategory === cat.id ? 'white' : '#3C3C43',
                                    cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                                    transition: 'all 0.15s ease',
                                }}
                            >
                                {cat.nombre}
                            </button>
                        ))}
                    </div>
                )}

                {/* Grid */}
                {loading ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
                        {[...Array(6)].map((_, i) => (
                            <div key={i} style={{ background: 'white', borderRadius: 16, height: 280, opacity: 0.6 }} />
                        ))}
                    </div>
                ) : products.length === 0 ? (
                    <div style={{
                        textAlign: 'center', padding: '80px 24px',
                        background: 'white', borderRadius: 16, border: '1px solid #E5E5EA',
                    }}>
                        <p style={{ fontSize: 40, marginBottom: 12 }}>📦</p>
                        <p style={{ fontSize: 16, fontWeight: 600, color: '#1D1D1F' }}>Sin productos</p>
                        <p style={{ fontSize: 14, color: '#8E8E93', marginTop: 4 }}>Prueba con otra categoría</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
                        {products.map(product => (
                            <Link
                                key={product.id}
                                href={`/products/${product.id}`}
                                style={{ textDecoration: 'none', display: 'block' }}
                            >
                                <div style={{
                                    background: 'white', borderRadius: 16,
                                    border: '1px solid #E5E5EA', overflow: 'hidden',
                                    transition: 'box-shadow 0.2s, transform 0.2s',
                                    cursor: 'pointer',
                                }}
                                    onMouseEnter={e => {
                                        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 30px rgba(0,0,0,0.1)';
                                        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
                                    }}
                                    onMouseLeave={e => {
                                        (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                                        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                                    }}
                                >
                                    {/* Imagen */}
                                    <div style={{
                                        height: 180, background: '#F5F5F7',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        overflow: 'hidden', position: 'relative',
                                    }}>
                                        {product.imageUrl ? (
                                            <img src={product.imageUrl} alt={product.nombre}
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        ) : (
                                            <span style={{ fontSize: 48 }}>🛍️</span>
                                        )}
                                        {product.category && (
                                            <span style={{
                                                position: 'absolute', top: 10, left: 10,
                                                background: 'rgba(0,113,227,0.1)', color: '#0071E3',
                                                fontSize: 11, fontWeight: 600, padding: '3px 10px',
                                                borderRadius: 20, border: '1px solid rgba(0,113,227,0.2)',
                                            }}>
                                                {product.category.nombre}
                                            </span>
                                        )}
                                    </div>

                                    {/* Info */}
                                    <div style={{ padding: '16px 18px' }}>
                                        <h2 style={{
                                            fontSize: 15, fontWeight: 600, color: '#1D1D1F',
                                            marginBottom: 4, lineHeight: 1.3,
                                        }}>{product.nombre}</h2>
                                        {product.descripcion && (
                                            <p style={{
                                                fontSize: 13, color: '#8E8E93', marginBottom: 12,
                                                overflow: 'hidden', display: '-webkit-box',
                                                WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                                            }}>{product.descripcion}</p>
                                        )}
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                                            <span style={{ fontSize: 18, fontWeight: 700, color: '#1D1D1F' }}>
                                                S/ {Number(product.precio).toFixed(2)}
                                            </span>
                                            <span style={{
                                                fontSize: 12, color: '#0071E3', fontWeight: 500,
                                            }}>Ver más →</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
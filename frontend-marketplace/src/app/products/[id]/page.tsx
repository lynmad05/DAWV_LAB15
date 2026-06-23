import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Product, ApiResponse } from '@/types/product';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';


async function getProduct(id: string): Promise<Product | null> {
    try {
        const res = await fetch(`${API_URL}/products/${id}`, {
            cache: 'no-store'
        });

        if (!res.ok) return null;

        const data: ApiResponse<Product> = await res.json();

        return data.success ? data.data : null;

    } catch {
        return null;
    }
}


export default async function ProductDetailPage({
    params
}: {
    params: Promise<{ id: string }>
}) {

    const { id } = await params;

    const product = await getProduct(id);

    if (!product) notFound();


    return (
        <div
            style={{
                background:'#F5F5F7',
                minHeight:'100vh',
                padding:'32px 16px'
            }}
        >

            <div
                style={{
                    maxWidth:650,
                    margin:'0 auto'
                }}
            >

                <Link
                    href="/"
                    style={{
                        display:'inline-flex',
                        marginBottom:18,
                        color:'#0071E3',
                        fontSize:14,
                        fontWeight:600,
                        textDecoration:'none'
                    }}
                >
                    ← Volver
                </Link>



                <div
                    style={{
                        background:'#fff',
                        borderRadius:24,
                        overflow:'hidden',
                        border:'1px solid #E5E5EA',
                        boxShadow:'0 8px 30px rgba(0,0,0,.08)'
                    }}
                >


                    {/* Imagen */}
                    <div
                        style={{
                            height:260,
                            background:'#FAFAFC',
                            display:'flex',
                            alignItems:'center',
                            justifyContent:'center',
                            padding:24
                        }}
                    >

                        {product.imageUrl ? (

                            <img
                                src={product.imageUrl}
                                alt={product.nombre}
                                style={{
                                    maxWidth:'100%',
                                    maxHeight:'220px',
                                    objectFit:'contain',
                                    borderRadius:16
                                }}
                            />

                        ) : (

                            <span style={{fontSize:70}}>
                                🛍️
                            </span>

                        )}

                    </div>



                    <div
                        style={{
                            padding:'24px 28px'
                        }}
                    >


                        {product.category && (

                            <span
                                style={{
                                    display:'inline-block',
                                    background:'#EAF3FF',
                                    color:'#0071E3',
                                    padding:'5px 12px',
                                    borderRadius:20,
                                    fontSize:12,
                                    fontWeight:600,
                                    marginBottom:12
                                }}
                            >
                                {product.category.nombre}
                            </span>

                        )}



                        <div
                            style={{
                                display:'flex',
                                justifyContent:'space-between',
                                alignItems:'flex-start',
                                gap:20,
                                flexWrap:'wrap'
                            }}
                        >

                            <h1
                                style={{
                                    fontSize:28,
                                    color:'#1D1D1F',
                                    fontWeight:700,
                                    margin:0
                                }}
                            >
                                {product.nombre}
                            </h1>


                            <span
                                style={{
                                    fontSize:24,
                                    fontWeight:700,
                                    color:'#0071E3'
                                }}
                            >
                                S/ {Number(product.precio).toFixed(2)}
                            </span>

                        </div>



                        {product.descripcion && (

                            <div
                                style={{
                                    marginTop:20,
                                    background:'#F5F5F7',
                                    borderRadius:14,
                                    padding:16
                                }}
                            >

                                <p
                                    style={{
                                        margin:0,
                                        color:'#3C3C43',
                                        lineHeight:1.6,
                                        fontSize:14
                                    }}
                                >
                                    {product.descripcion}
                                </p>

                            </div>

                        )}



                        <div
                            style={{
                                marginTop:20,
                                paddingTop:14,
                                borderTop:'1px solid #E5E5EA',
                                color:'#8E8E93',
                                fontSize:12
                            }}
                        >
                            ID #{product.id}
                        </div>


                    </div>

                </div>

            </div>

        </div>
    );
}
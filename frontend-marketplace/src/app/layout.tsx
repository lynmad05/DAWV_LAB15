import './globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'MiniMarket',
    description: 'Tu marketplace moderno',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="es">
            <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#F5F5F7' }}>
                <Navbar />
                <main style={{ flex: 1 }}>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
export default function Footer() {
    return (
        <footer style={{ background: 'white', borderTop: '1px solid #E5E5EA', marginTop: 'auto' }}>
            <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <span style={{ fontWeight: 700, fontSize: 15, color: '#1D1D1F' }}>
                    Mini<span style={{ color: '#0071E3' }}>Market</span>
                </span>
                <p style={{ fontSize: 13, color: '#8E8E93' }}>
                    © {new Date().getFullYear()} MiniMarket — Todos los derechos reservados
                </p>
            </div>
        </footer>
    );
}
export default function Card({ children }) {
    return (
        <section
            style={{
                border: '1px solid #f0e7e2',
                borderRadius: '12px',
                padding: '20px 24px',
                margin: '16px auto',
                backgroundColor: '#ffffff',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
                color: '#1e293b',
            }}
        >
            { children }
        </section>
    );
}
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function NotFoundPage() {
    const [countdown, setCountdown] = useState(5);
    const navigate = useNavigate();

    useEffect(() => {
        const interval = setInterval(() => {
            setCountdown(prev => prev - 1);
        }, 1000);

        const timeout = setTimeout(() => {
            navigate('/');
        }, 5000);

        return () => {
            clearInterval(interval);
            clearTimeout(timeout);
        };
    }, [navigate]);

    return (
        <div style={{ textAlign: 'center', padding: '50px' }}>
            <h1>404</h1>
            <p>Página no encontrada</p>

            <p style={{ fontSize: '18px', marginTop: '20px' }}>
                Redirigiendo en <strong>{countdown}</strong> segundos...
            </p>

            <Link to="/">← Volver al inicio</Link>
        </div>
    );
}





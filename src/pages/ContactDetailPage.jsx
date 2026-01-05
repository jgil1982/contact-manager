import { useParams, Link, useNavigate } from 'react-router-dom';

export default function ContactDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const currentId = Number(id);

    // Datos hardcodeados
    const contacts = [
        { id: 1, name: "Ana García", phone: "555-1234", email: "ana@email.com" },
        { id: 2, name: "Carlos López", phone: "555-5678", email: "carlos@email.com" },
        { id: 3, name: "María Torres", phone: "555-9012", email: "maria@email.com" }
    ];

    const contact = contacts.find(c => c.id === currentId);

    if (!contact) {
        return (
            <div>
                <h2>Contacto no encontrado</h2>
                <Link to="/">← Volver al inicio</Link>
            </div>
        );
    }

    const prev = contacts.find(c => c.id === currentId - 1);
    const next = contacts.find(c => c.id === currentId + 1);

    return (
        <div>
            <Link to="/">← Volver</Link>

            <h1>{contact.name}</h1>
            <p>📞 {contact.phone}</p>
            <p>📧 {contact.email}</p>

            <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
                <button
                    disabled={!prev}
                    onClick={() => navigate(`/contact/${currentId - 1}`)}
                >
                    ⬅️ Anterior
                </button>

                <button
                    disabled={!next}
                    onClick={() => navigate(`/contact/${currentId + 1}`)}
                >
                    Siguiente ➡️
                </button>
            </div>
        </div>
    );
}


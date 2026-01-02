import { useState, useEffect } from 'react';
import ContactCard from './ContactCard';
import { contactService } from '../services/contactService';

export default function ContactList({ contacts = [], onDeleteContact }) {

    // 🔹 Estados internos
    const [localContacts, setLocalContacts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // 🔹 Sincroniza props iniciales (evita bugs)
    useEffect(() => {
        if (Array.isArray(contacts)) {
            setLocalContacts(contacts);
        }
    }, [contacts]);

    // 🔹 Fetch usando Service Layer
    async function fetchContactsDirectly() {
        setIsLoading(true);
        setError(null);

        try {
            // Usar service en lugar de fetch directo
            const contacts = await contactService.fetchContacts();
            setLocalContacts(contacts);

        } catch (err) {
            setError(err.message);
            setLocalContacts([]);
        } finally {
            setIsLoading(false);
        }
    }

    // 🔹 Manejar eliminación local
    function handleDeleteContact(id) {
        setLocalContacts(prevContacts =>
            prevContacts.filter(contact => contact.id !== id)
        );
        // Mantener compatibilidad con prop si existe
        if (onDeleteContact) {
            onDeleteContact(id);
        }
    }

    // 🔹 Mostrar estadísticas del service
    function handleShowStats() {
        const stats = contactService.getStats();
        alert(
            `📊 Estadísticas del Service Layer\n\n` +
            `Requests realizados: ${stats.requestCount}\n` +
            `API URL: ${stats.apiUrl}`
        );
    }


    // 🔹 Loading
    if (isLoading) {
        return (
            <div style={{ textAlign: 'center', padding: '20px' }}>
                <p>⏳ Cargando contactos desde API...</p>
            </div>
        );
    }

    // 🔹 Error
    if (error) {
        return (
            <div style={{ textAlign: 'center', padding: '20px' }}>
                <p style={{ color: '#ff6b6b' }}>❌ Error: {error}</p>
                <button onClick={fetchContactsDirectly}>
                    🔄 Reintentar
                </button>
            </div>
        );
    }

    // 🔹 Sin contactos
    if (localContacts.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '20px' }}>
                <p>No hay contactos cargados.</p>
                <button
                    onClick={fetchContactsDirectly}
                    style={{
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        padding: '10px 20px',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        marginRight: '10px'
                    }}
                >
                    📡 Cargar Contactos
                </button>
                <button
                    onClick={handleShowStats}
                    style={{
                        backgroundColor: '#2196F3',
                        color: 'white',
                        padding: '10px 20px',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    📊 Ver Estadísticas
                </button>
            </div>
        );
    }

    // 🔹 Lista normal
    return (
        <div>
            {localContacts.map(contact => (
                <div
                    key={contact.id}
                    style={{
                        border: "1px solid #ddd",
                        padding: "10px",
                        marginBottom: "10px",
                        borderRadius: "6px"
                    }}
                >
                    <ContactCard
                        name={contact.name}
                        phone={contact.phone}
                    />


                    <button
                        onClick={() => handleDeleteContact(contact.id)}
                        style={{
                            backgroundColor: "red",
                            color: "white",
                            padding: "6px 10px",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                            marginTop: "8px"
                        }}
                    >
                        Eliminar
                    </button>
                </div>
            ))}

            {/* Botón de estadísticas al final de la lista */}
            <div style={{ textAlign: 'center', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #ddd' }}>
                <button
                    onClick={handleShowStats}
                    style={{
                        backgroundColor: '#2196F3',
                        color: 'white',
                        padding: '10px 20px',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    📊 Ver Estadísticas
                </button>
            </div>
        </div>
    );
}




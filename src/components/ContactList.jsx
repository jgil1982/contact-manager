import { useState, useEffect } from 'react';
import { fetchContacts, getErrorMessage } from '../services/contactService';

export default function ContactList({ onContactSelect }) {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // true al inicio porque cargamos automáticamente
  const [error, setError] = useState(null);

  // Carga automática al montar el componente
  useEffect(() => {
    loadContacts();
  }, []); // Array vacío = solo se ejecuta al montar

  async function loadContacts() {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchContacts();
      setContacts(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      {/* Header con título y botón */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3>📞 Agenda de Contactos</h3>
        <button onClick={loadContacts} disabled={isLoading}>
          {isLoading ? '⏳ Cargando...' : '🔄 Actualizar'}
        </button>
      </div>

      {/* Estado: Cargando */}
      {isLoading && (
        <div style={{
          textAlign: 'center',
          padding: '40px 20px',
          color: '#666'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '10px' }}>⏳</div>
          <p>Cargando contactos...</p>
        </div>
      )}

      {/* Estado: Error */}
      {error && !isLoading && (
        <div style={{
          backgroundColor: '#f8d7da',
          color: '#721c24',
          padding: '15px',
          borderRadius: '8px',
          marginBottom: '15px',
          border: '1px solid #f5c6cb'
        }}>
          <strong>❌ Error:</strong> {error}
          <button
            onClick={loadContacts}
            style={{
              marginLeft: '15px',
              padding: '5px 10px',
              cursor: 'pointer'
            }}
          >
            🔄 Reintentar
          </button>
        </div>
      )}

      {/* Estado: Lista vacía (sin error) */}
      {!isLoading && !error && contacts.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '40px 20px',
          color: '#666',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>📭</div>
          <p>No hay contactos todavía.</p>
          <p style={{ fontSize: '14px' }}>Los contactos que agregues aparecerán aquí.</p>
        </div>
      )}

      {/* Estado: Lista con datos */}
      {!isLoading && !error && contacts.length > 0 && (
        <>
          <p style={{ color: '#666', marginBottom: '15px' }}>
            {contacts.length} contacto{contacts.length !== 1 ? 's' : ''} encontrado{contacts.length !== 1 ? 's' : ''}
          </p>
          {contacts.map(contact => (
            <div
              key={contact.id}
              onClick={() => onContactSelect?.(contact)}
              style={{
                border: '1px solid #ddd',
                padding: '12px',
                margin: '8px 0',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
            >
              <h4 style={{ margin: '0 0 8px 0' }}>
                👤 {contact.fullname}
              </h4>
              <p style={{ margin: '4px 0', color: '#666' }}>📞 {contact.phonenumber}</p>
              {contact.email && (
                <p style={{ margin: '4px 0', color: '#666' }}>✉️ {contact.email}</p>
              )}
              {contact.type && (
                <span style={{ fontSize: '12px', backgroundColor: '#e9ecef', padding: '2px 8px', borderRadius: '12px' }}>
                  {contact.type}
                </span>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  );
}

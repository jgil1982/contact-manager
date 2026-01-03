import { useState } from 'react';
import ContactList from '../components/ContactList';

export default function HomePage() {
  const [selectedContact, setSelectedContact] = useState(null);

  function handleContactSelect(contact) {
    setSelectedContact(contact);
    console.log('Contacto seleccionado:', contact);
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>📇 Contact Manager</h1>

      <ContactList onContactSelect={handleContactSelect} />

      {selectedContact && (
        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#e7f3ff',
          borderRadius: '8px',
          border: '1px solid #b3d9ff'
        }}>
          <h4 style={{ margin: '0 0 10px 0' }}>📋 Contacto Seleccionado</h4>
          <p><strong>Nombre:</strong> {selectedContact.fullname}</p>
          <p><strong>Teléfono:</strong> {selectedContact.phonenumber}</p>
          <p><strong>Email:</strong> {selectedContact.email || 'No disponible'}</p>
          {selectedContact.type && <p><strong>Tipo:</strong> {selectedContact.type}</p>}
        </div>
      )}
    </div>
  );
}

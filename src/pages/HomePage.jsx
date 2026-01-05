import { useState } from 'react';
import ContactList from '../components/ContactList';
import ContactForm from '../components/ContactForm';
import ContactEditForm from '../components/ContactEditForm';

export default function HomePage() {
  const [selectedContact, setSelectedContact] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [editingContact, setEditingContact] = useState(null);

  function handleContactSelect(contact) {
    setSelectedContact(contact);
    console.log('Contacto seleccionado:', contact);
    // Abrir modal de edición
    setEditingContact(contact);
  }

  function handleContactCreated(newContact) {
    console.log('Contacto creado:', newContact);
    // Incrementar key para refrescar la lista
    setRefreshKey(prevKey => prevKey + 1);
  }

  function handleContactUpdated(updatedContact) {
    console.log('Contacto actualizado:', updatedContact);
    // Incrementar key para refrescar la lista
    setRefreshKey(prevKey => prevKey + 1);
    // Cerrar modal
    setEditingContact(null);
  }

  function handleCloseEditModal() {
    setEditingContact(null);
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>📇 Contact Manager</h1>

      <ContactForm onContactCreated={handleContactCreated} />

      <ContactList key={refreshKey} onContactSelect={handleContactSelect} />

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

      {editingContact && (
        <ContactEditForm
          contact={editingContact}
          onClose={handleCloseEditModal}
          onContactUpdated={handleContactUpdated}
        />
      )}
    </div>
  );
}

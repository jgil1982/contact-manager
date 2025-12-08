import { useState } from 'react';
import Header from './components/Header';
import ContactList from './components/ContactList';

export default function App() {
  const [contacts, setContacts] = useState([
    { id: 1, name: "Ana García", phone: "555-1234", isFavorite: true },
    { id: 2, name: "Carlos López", phone: "555-5678", isFavorite: false },
    { id: 3, name: "María Torres", phone: "555-9012", isFavorite: true }
  ]);

  function handleAddContact() {
    const nextNumber = contacts.length + 1;

    const newContact = {
      id: Date.now(),
      name: `Contacto ${nextNumber}`,
      phone: "000-0000",
      isFavorite: false
    };

    setContacts([...contacts, newContact]);
  }

  function handleDeleteContact(contactId) {
    const updatedContacts = contacts.filter(function (contact) {
      return contact.id !== contactId;
    });
    setContacts(updatedContacts);
  }

  const favoriteCount = contacts.filter(function (c) {
    return c.isFavorite;
  }).length;

  return (
    <div style={{ padding: "1rem" }}>
      <Header />

      <p>Total: {contacts.length} contactos</p>
      <p>Favoritos: {favoriteCount}</p>

      <button
        onClick={handleAddContact}
        style={{
          padding: "10px 16px",
          backgroundColor: "#4A90E2",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "1rem"
        }}
      >
        + Agregar Contacto
      </button>

      <ContactList
        contacts={contacts}
        onDeleteContact={handleDeleteContact}
      />
    </div>
  );
}














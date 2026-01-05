import { useState } from 'react';
import { createContact } from '../services/contactService';

function ContactForm({ onContactCreated }) {
  const [formData, setFormData] = useState({
    fullname: '',
    phonenumber: '',
    email: '',
    type: ''
  });

  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    setSuccess(false);

    try {
      const newContact = await createContact(formData);

      // Limpiar formulario después de crear
      setFormData({
        fullname: '',
        phonenumber: '',
        email: '',
        type: ''
      });

      setSuccess(true);

      // Notificar al componente padre
      if (onContactCreated) {
        onContactCreated(newContact);
      }

      // Ocultar mensaje de éxito después de 3 segundos
      setTimeout(() => setSuccess(false), 3000);

    } catch (err) {
      setError(err.message || 'Error al crear el contacto');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Crear Nuevo Contacto</h2>

      {error && (
        <div style={{
          padding: '10px',
          backgroundColor: '#ffebee',
          color: '#c62828',
          borderRadius: '4px',
          marginBottom: '15px'
        }}>
          ❌ {error}
        </div>
      )}

      {success && (
        <div style={{
          padding: '10px',
          backgroundColor: '#e8f5e9',
          color: '#2e7d32',
          borderRadius: '4px',
          marginBottom: '15px'
        }}>
          ✅ Contacto creado exitosamente
        </div>
      )}

      <div>
        <label>Nombre Completo:</label>
        <input
          type="text"
          name="fullname"
          value={formData.fullname}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Teléfono:</label>
        <input
          type="tel"
          name="phonenumber"
          value={formData.phonenumber}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Tipo:</label>
        <input
          type="text"
          name="type"
          value={formData.type}
          onChange={handleChange}
          placeholder="Ej: trabajo, personal, familia"
          required
        />
      </div>

      <button type="submit" disabled={isSaving}>
        {isSaving ? 'Guardando...' : 'Crear Contacto'}
      </button>
    </form>
  );
}

export default ContactForm;

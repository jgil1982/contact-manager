import { useState } from 'react';
import { createContact } from '../services/contactService';

function ContactForm({ onContactCreated }) {
  const [formData, setFormData] = useState({
    fullname: '',
    phonenumber: '',
    email: '',
    type: ''
  });

  // Estado para tracking de campos tocados
  const [touched, setTouched] = useState({
    fullname: false,
    phonenumber: false,
    email: false,
    type: false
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

  // Handler para onBlur - marca el campo como tocado
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
  };

  // Función de validación por campo
  function validateField(fieldName, value) {
    switch (fieldName) {
      case 'fullname':
        if (!value.trim()) return 'El nombre es requerido';
        if (value.length < 2) return 'Mínimo 2 caracteres';
        return '';
      case 'email':
        if (!value.trim()) return 'El email es requerido';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Email inválido';
        return '';
      case 'phonenumber':
        if (value && !/^\d{9,}$/.test(value.replace(/\D/g, ''))) {
          return 'Teléfono debe tener al menos 9 dígitos';
        }
        return '';
      case 'type':
        if (!value.trim()) return 'El tipo es requerido';
        return '';
      default:
        return '';
    }
  }

  // Calcular errores actuales
  const errors = {
    fullname: validateField('fullname', formData.fullname),
    email: validateField('email', formData.email),
    phonenumber: validateField('phonenumber', formData.phonenumber),
    type: validateField('type', formData.type)
  };

  // Verificar si el formulario es válido
  const isFormValid = !errors.fullname && !errors.email && !errors.phonenumber && !errors.type;

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Marcar todos los campos como tocados al intentar enviar
    setTouched({
      fullname: true,
      phonenumber: true,
      email: true,
      type: true
    });

    // Validar antes de enviar
    if (!isFormValid) {
      setError('Por favor, corrige los errores en el formulario');
      return;
    }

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

      // Resetear campos tocados
      setTouched({
        fullname: false,
        phonenumber: false,
        email: false,
        type: false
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

      <div style={{ marginBottom: '15px' }}>
        <label htmlFor="fullname" style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
          Nombre Completo *
        </label>
        <input
          id="fullname"
          type="text"
          name="fullname"
          value={formData.fullname}
          onChange={handleChange}
          onBlur={handleBlur}
          style={{
            width: '100%',
            padding: '8px',
            borderRadius: '4px',
            border: `2px solid ${
              touched.fullname
                ? errors.fullname
                  ? '#f44336'
                  : '#4caf50'
                : '#ccc'
            }`,
            outline: 'none',
            transition: 'border-color 0.2s'
          }}
        />
        {touched.fullname && errors.fullname && (
          <span style={{ color: '#f44336', fontSize: '12px', marginTop: '4px', display: 'block' }}>
            ⚠️ {errors.fullname}
          </span>
        )}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label htmlFor="phonenumber" style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
          Teléfono
        </label>
        <input
          id="phonenumber"
          type="tel"
          name="phonenumber"
          value={formData.phonenumber}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Ej: 987654321"
          style={{
            width: '100%',
            padding: '8px',
            borderRadius: '4px',
            border: `2px solid ${
              touched.phonenumber
                ? errors.phonenumber
                  ? '#f44336'
                  : '#4caf50'
                : '#ccc'
            }`,
            outline: 'none',
            transition: 'border-color 0.2s'
          }}
        />
        {touched.phonenumber && errors.phonenumber && (
          <span style={{ color: '#f44336', fontSize: '12px', marginTop: '4px', display: 'block' }}>
            ⚠️ {errors.phonenumber}
          </span>
        )}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label htmlFor="email" style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
          Email *
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="ejemplo@correo.com"
          style={{
            width: '100%',
            padding: '8px',
            borderRadius: '4px',
            border: `2px solid ${
              touched.email
                ? errors.email
                  ? '#f44336'
                  : '#4caf50'
                : '#ccc'
            }`,
            outline: 'none',
            transition: 'border-color 0.2s'
          }}
        />
        {touched.email && errors.email && (
          <span style={{ color: '#f44336', fontSize: '12px', marginTop: '4px', display: 'block' }}>
            ⚠️ {errors.email}
          </span>
        )}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label htmlFor="type" style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
          Tipo *
        </label>
        <input
          id="type"
          type="text"
          name="type"
          value={formData.type}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Ej: trabajo, personal, familia"
          style={{
            width: '100%',
            padding: '8px',
            borderRadius: '4px',
            border: `2px solid ${
              touched.type
                ? errors.type
                  ? '#f44336'
                  : '#4caf50'
                : '#ccc'
            }`,
            outline: 'none',
            transition: 'border-color 0.2s'
          }}
        />
        {touched.type && errors.type && (
          <span style={{ color: '#f44336', fontSize: '12px', marginTop: '4px', display: 'block' }}>
            ⚠️ {errors.type}
          </span>
        )}
      </div>

      <button
        type="submit"
        disabled={isSaving}
        style={{
          padding: '10px 20px',
          backgroundColor: isSaving ? '#ccc' : '#1976d2',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: isSaving ? 'not-allowed' : 'pointer',
          fontSize: '16px',
          fontWeight: '500'
        }}
      >
        {isSaving ? 'Guardando...' : 'Crear Contacto'}
      </button>
    </form>
  );
}

export default ContactForm;

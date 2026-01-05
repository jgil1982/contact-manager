import { useState, useEffect } from 'react';
import { updateContact } from '../services/contactService';

function ContactEditForm({ contact, onClose, onContactUpdated }) {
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

  // Pre-llenar el formulario con los datos del contacto
  useEffect(() => {
    if (contact) {
      setFormData({
        fullname: contact.fullname || '',
        phonenumber: contact.phonenumber || '',
        email: contact.email || '',
        type: contact.type || ''
      });
    }
  }, [contact]);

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
      const updatedContactData = await updateContact(contact.id, formData);

      setSuccess(true);

      // Notificar al componente padre
      if (onContactUpdated) {
        onContactUpdated(updatedContactData);
      }

      // Cerrar el modal después de 1 segundo
      setTimeout(() => {
        onClose();
      }, 1000);

    } catch (err) {
      setError(err.message || 'Error al actualizar el contacto');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    // Overlay del modal
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      {/* Modal */}
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        maxWidth: '500px',
        width: '90%',
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        <h2>Editar Contacto</h2>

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
            ✅ Contacto actualizado exitosamente
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="edit-fullname" style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Nombre Completo *
            </label>
            <input
              id="edit-fullname"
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
            <label htmlFor="edit-phonenumber" style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Teléfono
            </label>
            <input
              id="edit-phonenumber"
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
            <label htmlFor="edit-email" style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Email *
            </label>
            <input
              id="edit-email"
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

          <div style={{ marginBottom: '20px' }}>
            <label htmlFor="edit-type" style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Tipo *
            </label>
            <input
              id="edit-type"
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

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              style={{
                padding: '10px 20px',
                borderRadius: '4px',
                border: '1px solid #ccc',
                backgroundColor: '#f5f5f5',
                cursor: isSaving ? 'not-allowed' : 'pointer'
              }}
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={isSaving}
              style={{
                padding: '10px 20px',
                borderRadius: '4px',
                border: 'none',
                backgroundColor: isSaving ? '#ccc' : '#1976d2',
                color: 'white',
                cursor: isSaving ? 'not-allowed' : 'pointer'
              }}
            >
              {isSaving ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactEditForm;

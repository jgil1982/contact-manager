function DeleteConfirmModal({ contact, onConfirm, onCancel, isDeleting }) {
  if (!contact) return null;

  return (
    // Overlay del modal
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 2000
    }}>
      {/* Modal */}
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '12px',
        maxWidth: '450px',
        width: '90%',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
      }}>
        {/* Ícono de advertencia */}
        <div style={{
          textAlign: 'center',
          fontSize: '48px',
          marginBottom: '20px'
        }}>
          ⚠️
        </div>

        {/* Título */}
        <h2 style={{
          textAlign: 'center',
          color: '#d32f2f',
          marginBottom: '15px',
          fontSize: '24px'
        }}>
          Confirmar Eliminación
        </h2>

        {/* Mensaje */}
        <p style={{
          textAlign: 'center',
          color: '#333',
          fontSize: '16px',
          lineHeight: '1.6',
          marginBottom: '10px'
        }}>
          ¿Estás seguro de que deseas eliminar a:
        </p>

        {/* Nombre del contacto */}
        <p style={{
          textAlign: 'center',
          color: '#1976d2',
          fontSize: '18px',
          fontWeight: 'bold',
          marginBottom: '20px'
        }}>
          {contact.fullname}?
        </p>

        {/* Advertencia */}
        <p style={{
          textAlign: 'center',
          color: '#666',
          fontSize: '14px',
          marginBottom: '25px',
          fontStyle: 'italic'
        }}>
          Esta acción no se puede deshacer.
        </p>

        {/* Botones */}
        <div style={{
          display: 'flex',
          gap: '15px',
          justifyContent: 'center'
        }}>
          <button
            onClick={onCancel}
            disabled={isDeleting}
            style={{
              padding: '12px 30px',
              borderRadius: '6px',
              border: '2px solid #ccc',
              backgroundColor: 'white',
              color: '#333',
              cursor: isDeleting ? 'not-allowed' : 'pointer',
              fontSize: '16px',
              fontWeight: '500',
              transition: 'all 0.2s',
              opacity: isDeleting ? 0.5 : 1
            }}
          >
            Cancelar
          </button>

          <button
            onClick={onConfirm}
            disabled={isDeleting}
            style={{
              padding: '12px 30px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: isDeleting ? '#ccc' : '#d32f2f',
              color: 'white',
              cursor: isDeleting ? 'not-allowed' : 'pointer',
              fontSize: '16px',
              fontWeight: '500',
              transition: 'all 0.2s'
            }}
          >
            {isDeleting ? '🗑️ Eliminando...' : '🗑️ Eliminar'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmModal;

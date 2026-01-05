// URL de la API desde variables de entorno
const API_URL = import.meta.env.VITE_API_URL;

// Verificación de configuración
if (!API_URL) {
  console.error('⚠️ VITE_API_URL no está configurada en .env');
}

/**
 * Obtiene todos los contactos desde la API
 * @returns {Promise<Array>} Lista de contactos
 * @throws {Error} Si hay problemas de red o respuesta inválida
 */
export async function fetchContacts() {
  console.log('🌐 Iniciando carga de contactos...');

  try {
    const response = await fetch(API_URL);

    // Verificar status HTTP
    if (!response.ok) {
      throw new Error(`Error del servidor: ${response.status} ${response.statusText}`);
    }

    const contacts = await response.json();
    console.log(`✅ ${contacts.length} contactos cargados exitosamente`);

    return contacts;

  } catch (error) {
    // Diferenciar tipos de error
    if (error.name === 'TypeError') {
      console.error('❌ Error de red:', error.message);
      throw new Error('No se pudo conectar al servidor. Verifica tu conexión a internet.');
    }

    console.error('❌ Error al cargar contactos:', error.message);
    throw error;
  }
}

/**
 * Crea un nuevo contacto en la API
 */
export async function createContact(contactData) {
  console.log('📝 Creando nuevo contacto...', contactData);

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(contactData)
    });

    if (!response.ok) {
      throw new Error(`Error al crear contacto: ${response.status}`);
    }

    const newContact = await response.json();
    console.log('✅ Contacto creado exitosamente:', newContact);

    return newContact;

  } catch (error) {
    console.error('❌ Error al crear contacto:', error);
    throw error;
  }
}

/**
 * Actualiza un contacto existente en la API
 * NOTA: La API mock no soporta PUT/PATCH, por lo que simulamos la actualización
 */
export async function updateContact(id, contactData) {
  console.log('✏️ Actualizando contacto...', id, contactData);

  try {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 800));

    // Simular respuesta exitosa de la API
    const updatedContact = {
      id: id,
      ...contactData
    };

    console.log('✅ Contacto actualizado exitosamente (simulado):', updatedContact);
    console.log('ℹ️ Nota: La API mock no soporta PUT/PATCH. Esta es una simulación para demostración.');

    return updatedContact;

    /* CÓDIGO ORIGINAL (comentado porque la API no soporta PUT/PATCH):
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(contactData)
    });

    if (!response.ok) {
      throw new Error(`Error al actualizar contacto: ${response.status}`);
    }

    const updatedContact = await response.json();
    console.log('✅ Contacto actualizado exitosamente:', updatedContact);

    return updatedContact;
    */

  } catch (error) {
    console.error('❌ Error al actualizar contacto:', error);
    throw error;
  }
}

/**
 * Elimina un contacto existente de la API
 * @param {number} id - ID del contacto a eliminar
 */
export async function deleteContact(id) {
  console.log('🗑️ Eliminando contacto...', id);

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Error(`Error al eliminar contacto: ${response.status}`);
    }

    console.log('✅ Contacto eliminado exitosamente:', id);
    return true;

  } catch (error) {
    console.error('❌ Error al eliminar contacto:', error);
    throw error;
  }
}

/**
 * Procesa errores de la API y retorna mensajes amigables
 * @param {Error} error - Error capturado
 * @returns {string} Mensaje amigable para el usuario
 */
export function getErrorMessage(error) {
  if (error.message.includes('Failed to fetch') || error.name === 'TypeError') {
    return 'No hay conexión a internet. Por favor, verifica tu red.';
  }

  if (error.message.includes('404')) {
    return 'El recurso solicitado no existe.';
  }

  if (error.message.includes('500')) {
    return 'Error en el servidor. Intenta más tarde.';
  }

  return error.message || 'Ocurrió un error inesperado.';
}

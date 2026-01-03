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

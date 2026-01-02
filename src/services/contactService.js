// src/services/contactService.js

/**
 * Service Layer para gestión de contactos
 * Separa la lógica de API de los componentes
 */
class ContactService {
    constructor() {
        // Guardar URL de la API desde variables de entorno
        this.apiUrl = import.meta.env.VITE_API_URL;

        // Contador de requests realizados
        this.requestCount = 0;
    }

    /**
     * Obtiene contactos desde la API
     * @returns {Promise<Array>} Array de contactos normalizados
     */
    async fetchContacts() {
        this.requestCount++; // Incrementar contador

        try {
            const response = await fetch(this.apiUrl, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                throw new Error('Formato de datos inválido');
            }

            // Transformación de datos: normalizar campos de la API
            const normalizedContacts = data.map(contact => ({
                id: contact.id,
                name: contact.fullname,          // fullname → name
                phone: contact.phonenumber,      // phonenumber → phone
                email: contact.email,
                type: contact.type,
                company: contact.company,
                birthday: contact.birthday,
                isFavorite: contact.isFavorite ?? false
            }));

            return normalizedContacts;

        } catch (error) {
            // Re-lanzar el error para que el componente lo maneje
            throw new Error(`Error al cargar contactos: ${error.message}`);
        }
    }

    /**
     * Obtiene estadísticas del service
     * @returns {Object} Objeto con estadísticas
     */
    getStats() {
        return {
            requestCount: this.requestCount,
            apiUrl: this.apiUrl
        };
    }
}

// Exportar instancia única (Singleton pattern)
export const contactService = new ContactService();

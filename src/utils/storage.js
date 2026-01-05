// Clave para guardar favoritos en localStorage
const FAVORITES_KEY = 'agenda_favorites';

/**
 * Obtiene la lista de IDs de contactos favoritos desde localStorage
 * @returns {Array<number>} Array de IDs de favoritos
 */
export function getFavorites() {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('❌ Error leyendo favoritos:', error);
    return [];
  }
}

/**
 * Guarda la lista de IDs de favoritos en localStorage
 * @param {Array<number>} favoriteIds - Array de IDs a guardar
 */
export function saveFavorites(favoriteIds) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
    console.log('✅ Favoritos guardados:', favoriteIds);
  } catch (error) {
    console.error('❌ Error guardando favoritos:', error);
  }
}

/**
 * Alterna el estado de favorito de un contacto
 * @param {number} contactId - ID del contacto
 * @returns {Array<number>} Nueva lista de favoritos
 */
export function toggleFavorite(contactId) {
  const favorites = getFavorites();

  const newFavorites = favorites.includes(contactId)
    ? favorites.filter(id => id !== contactId)  // Quitar de favoritos
    : [...favorites, contactId];                 // Agregar a favoritos

  saveFavorites(newFavorites);

  console.log(
    favorites.includes(contactId)
      ? `💔 Contacto ${contactId} removido de favoritos`
      : `⭐ Contacto ${contactId} agregado a favoritos`
  );

  return newFavorites;
}

/**
 * Verifica si un contacto es favorito
 * @param {number} contactId - ID del contacto
 * @returns {boolean} true si es favorito
 */
export function isFavorite(contactId) {
  const favorites = getFavorites();
  return favorites.includes(contactId);
}

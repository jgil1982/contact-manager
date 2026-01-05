import { useState, useEffect } from 'react';
import { fetchContacts, getErrorMessage } from '../services/contactService';

export default function ContactList({ onContactSelect, onDelete, favoriteIds = [], onToggleFavorite }) {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // true al inicio porque cargamos automáticamente
  const [error, setError] = useState(null);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  // RETO A: Estado para búsqueda
  const [searchQuery, setSearchQuery] = useState('');

  // RETO B: Estado para ordenamiento
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' o 'desc'

  // Carga automática al montar el componente
  useEffect(() => {
    loadContacts();
  }, []); // Array vacío = solo se ejecuta al montar

  // RETO D: Cargar preferencias desde localStorage al inicio
  useEffect(() => {
    try {
      const savedSearch = localStorage.getItem('contacts_search_query');
      const savedSort = localStorage.getItem('contacts_sort_order');

      if (savedSearch) {
        setSearchQuery(savedSearch);
        console.log('📂 Búsqueda restaurada:', savedSearch);
      }

      if (savedSort && (savedSort === 'asc' || savedSort === 'desc')) {
        setSortOrder(savedSort);
        console.log('📂 Ordenamiento restaurado:', savedSort);
      }
    } catch (error) {
      console.error('❌ Error cargando preferencias:', error);
    }
  }, []);

  // RETO D: Guardar searchQuery en localStorage cuando cambie
  useEffect(() => {
    try {
      localStorage.setItem('contacts_search_query', searchQuery);
    } catch (error) {
      console.error('❌ Error guardando búsqueda:', error);
    }
  }, [searchQuery]);

  // RETO D: Guardar sortOrder en localStorage cuando cambie
  useEffect(() => {
    try {
      localStorage.setItem('contacts_sort_order', sortOrder);
    } catch (error) {
      console.error('❌ Error guardando ordenamiento:', error);
    }
  }, [sortOrder]);

  async function loadContacts() {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchContacts();
      setContacts(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }

  // FLUJO DE DATOS: contacts → filteredBySearch → filteredByFavorites → sortedContacts → render

  // RETO A: Filtrar por búsqueda
  const filteredBySearch = searchQuery.trim()
    ? contacts.filter(contact =>
        contact.fullname.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : contacts;

  // Filtrar por favoritos (aplica sobre resultado de búsqueda)
  const filteredByFavorites = showOnlyFavorites
    ? filteredBySearch.filter(contact => favoriteIds.includes(contact.id))
    : filteredBySearch;

  // RETO B: Ordenar alfabéticamente
  const sortedContacts = [...filteredByFavorites].sort((a, b) => {
    const comparison = a.fullname.localeCompare(b.fullname, 'es');
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  // Contactos finales para renderizar
  const filteredContacts = sortedContacts;

  // Contadores
  const favoritesCount = contacts.filter(contact => favoriteIds.includes(contact.id)).length;
  const totalContacts = contacts.length;

  return (
    <div>
      {/* Header con título y botones */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', flexWrap: 'wrap', gap: '10px' }}>
        <h3>📞 Agenda de Contactos</h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
            style={{
              padding: '8px 16px',
              backgroundColor: showOnlyFavorites ? '#ffc107' : '#f5f5f5',
              border: showOnlyFavorites ? '2px solid #ff9800' : '1px solid #ccc',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: showOnlyFavorites ? 'bold' : 'normal',
              transition: 'all 0.2s'
            }}
          >
            {showOnlyFavorites ? '⭐ Mostrando Favoritos' : '☆ Mostrar Favoritos'} ({favoritesCount})
          </button>
          <button onClick={loadContacts} disabled={isLoading}>
            {isLoading ? '⏳ Cargando...' : '🔄 Actualizar'}
          </button>
        </div>
      </div>

      {/* RETO A: Input de búsqueda y RETO B: Botón de ordenamiento */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {/* RETO A: Input de búsqueda */}
        <input
          type="text"
          placeholder="🔍 Buscar por nombre..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            flex: '1',
            minWidth: '200px',
            padding: '10px 15px',
            borderRadius: '6px',
            border: '2px solid #ddd',
            fontSize: '16px',
            outline: 'none',
            transition: 'border-color 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#1976d2'}
          onBlur={(e) => e.target.style.borderColor = '#ddd'}
        />

        {/* RETO B: Botón de ordenamiento */}
        <button
          onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          style={{
            padding: '10px 20px',
            backgroundColor: '#f5f5f5',
            border: '2px solid #ddd',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '500',
            transition: 'all 0.2s',
            whiteSpace: 'nowrap'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#e0e0e0';
            e.target.style.borderColor = '#999';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#f5f5f5';
            e.target.style.borderColor = '#ddd';
          }}
        >
          {sortOrder === 'asc' ? '🔼 A→Z' : '🔽 Z→A'}
        </button>
      </div>

      {/* RETO C: Contador de contactos */}
      {!isLoading && !error && totalContacts > 0 && (
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '15px' }}>
          📊 Mostrando <strong>{filteredContacts.length}</strong> de <strong>{totalContacts}</strong> contactos
          {searchQuery && ` (búsqueda: "${searchQuery}")`}
          {showOnlyFavorites && ` (solo favoritos)`}
        </p>
      )}

      {/* Estado: Cargando */}
      {isLoading && (
        <div style={{
          textAlign: 'center',
          padding: '40px 20px',
          color: '#666'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '10px' }}>⏳</div>
          <p>Cargando contactos...</p>
        </div>
      )}

      {/* Estado: Error */}
      {error && !isLoading && (
        <div style={{
          backgroundColor: '#f8d7da',
          color: '#721c24',
          padding: '15px',
          borderRadius: '8px',
          marginBottom: '15px',
          border: '1px solid #f5c6cb'
        }}>
          <strong>❌ Error:</strong> {error}
          <button
            onClick={loadContacts}
            style={{
              marginLeft: '15px',
              padding: '5px 10px',
              cursor: 'pointer'
            }}
          >
            🔄 Reintentar
          </button>
        </div>
      )}

      {/* Estado: Lista vacía (sin error) - RETO C */}
      {!isLoading && !error && filteredContacts.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '40px 20px',
          color: '#666',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>
            {searchQuery ? '🔍' : showOnlyFavorites ? '⭐' : '📭'}
          </div>

          {/* RETO C: Mensaje según el contexto */}
          {searchQuery ? (
            <>
              <p style={{ fontSize: '18px', fontWeight: '500', marginBottom: '10px' }}>
                No se encontraron contactos
              </p>
              <p style={{ fontSize: '14px' }}>
                No hay resultados para <strong>"{searchQuery}"</strong>
              </p>
              <p style={{ fontSize: '14px', marginTop: '10px', color: '#999' }}>
                Intenta con otro término de búsqueda
              </p>
            </>
          ) : showOnlyFavorites ? (
            <>
              <p>No hay contactos favoritos todavía.</p>
              <p style={{ fontSize: '14px' }}>
                Haz clic en la estrella ☆ de un contacto para agregarlo a favoritos.
              </p>
            </>
          ) : (
            <>
              <p>No hay contactos todavía.</p>
              <p style={{ fontSize: '14px' }}>
                Los contactos que agregues aparecerán aquí.
              </p>
            </>
          )}
        </div>
      )}

      {/* Estado: Lista con datos */}
      {!isLoading && !error && filteredContacts.length > 0 && (
        <>
          {filteredContacts.map(contact => {
            const isFavorite = favoriteIds.includes(contact.id);

            return (
              <div
                key={contact.id}
                style={{
                  border: '1px solid #ddd',
                  padding: '12px',
                  margin: '8px 0',
                  borderRadius: '8px',
                  transition: 'background-color 0.2s',
                  position: 'relative'
                }}
              >
                <div
                  onClick={() => onContactSelect?.(contact)}
                  style={{ cursor: 'pointer', paddingRight: '150px' }}
                >
                  <h4 style={{ margin: '0 0 8px 0' }}>
                    👤 {contact.fullname}
                  </h4>
                  <p style={{ margin: '4px 0', color: '#666' }}>📞 {contact.phonenumber}</p>
                  {contact.email && (
                    <p style={{ margin: '4px 0', color: '#666' }}>✉️ {contact.email}</p>
                  )}
                  {contact.type && (
                    <span style={{ fontSize: '12px', backgroundColor: '#e9ecef', padding: '2px 8px', borderRadius: '12px' }}>
                      {contact.type}
                    </span>
                  )}
                </div>

                {/* Botón de favorito (estrella) */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite?.(contact.id);
                  }}
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '120px',
                    backgroundColor: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '24px',
                    padding: '4px',
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.2)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                >
                  {isFavorite ? '⭐' : '☆'}
                </button>

                {/* Botón de eliminar */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete?.(contact);
                  }}
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    backgroundColor: '#d32f2f',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '6px 12px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#b71c1c'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#d32f2f'}
                >
                  🗑️ Eliminar
                </button>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}

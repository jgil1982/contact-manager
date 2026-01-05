# Contact Manager - Laboratorio 08

## Descripción
**Contact Manager** es una aplicación web completa desarrollada con **React**, **Vite** y **React Router** que permite gestionar contactos con funcionalidades avanzadas de validación, CRUD completo, favoritos persistentes y búsqueda en tiempo real.

Este proyecto fue creado como parte del **Laboratorio 08** del curso Code 301, demostrando competencias en desarrollo frontend moderno, manejo de estado, integración con APIs REST y mejores prácticas de UX.

## Características Principales

### 🔐 Validación Avanzada de Formularios
- **Validación en tiempo real** con estado `touched`
- **Feedback visual** con bordes rojos/verdes según validación
- **Mensajes de error descriptivos** debajo de cada campo
- **Reglas de validación:**
  - Nombre completo: requerido, mínimo 2 caracteres
  - Email: requerido, formato válido (regex)
  - Teléfono: opcional, mínimo 9 dígitos si se proporciona
  - Tipo: requerido
- Validación antes de submit para prevenir envíos inválidos

### 📝 CRUD Completo
- **Crear (POST):** Formulario controlado con validación avanzada
- **Leer (GET):** Carga automática desde API con estados de loading/error
- **Actualizar (PUT):** Modal de edición con formulario pre-llenado
- **Eliminar (DELETE):** Modal de confirmación custom con advertencias
- Actualización automática de la lista después de cada operación

### ⭐ Sistema de Favoritos con Persistencia
- **Marcar/Desmarcar favoritos** con click en estrella (⭐/☆)
- **Persistencia en localStorage** - favoritos se mantienen al recargar
- **Filtro de favoritos** - mostrar solo contactos favoritos
- **Contador dinámico** de favoritos
- Funciones de storage organizadas en módulo separado

### 🔍 Búsqueda y Filtrado Avanzado
- **Búsqueda en tiempo real** mientras escribes
- **Case-insensitive** - búsqueda sin importar mayúsculas/minúsculas
- **Ordenamiento alfabético** A→Z / Z→A con toggle visual
- **Múltiples filtros combinados:** búsqueda + favoritos + ordenamiento
- **Contador inteligente:** "Mostrando X de Y contactos"
- **Mensajes contextuales** cuando no hay resultados

### 💾 Persistencia de Preferencias
- **Término de búsqueda** guardado en localStorage
- **Preferencia de ordenamiento** (A-Z o Z-A) guardada
- **Restauración automática** al recargar la página
- Experiencia de usuario continua entre sesiones

### 🧭 Navegación con React Router
- **Rutas dinámicas** con React Router DOM
- **Navbar persistente** con indicadores de ruta activa
- **Scroll suave** al hacer clic en Home
- **Página 404** con redirección automática
- **Página About** con información del proyecto

## Tecnologías Utilizadas
- **React 19.2.0:** Biblioteca de JavaScript para construir interfaces de usuario
- **React Router DOM 7.11.0:** Enrutamiento del lado del cliente
- **Vite 7.2.4:** Herramienta de construcción y desarrollo rápido
- **JavaScript ES6+:** Sintaxis moderna (async/await, destructuring, arrow functions)
- **LocalStorage API:** Persistencia de datos en el navegador
- **Fetch API:** Integración con API REST externa
- **ESLint:** Linter para código JavaScript/React

## Estructura del Proyecto

```
contact-manager-lab08/
├── public/
├── src/
│   ├── components/              # Componentes reutilizables
│   │   ├── Navbar.jsx           # Barra de navegación con scroll suave
│   │   ├── ContactList.jsx      # Lista de contactos con búsqueda y filtros
│   │   ├── ContactForm.jsx      # Formulario de creación con validación
│   │   ├── ContactEditForm.jsx  # Formulario de edición (modal)
│   │   ├── DeleteConfirmModal.jsx # Modal de confirmación para eliminar
│   │   ├── SplashScreen.jsx     # Pantalla de carga inicial
│   │   ├── ContactCard.jsx      # Tarjeta de contacto individual
│   │   ├── Header.jsx           # Encabezado de la aplicación
│   │   ├── Footer.jsx           # Pie de página
│   │   └── Copyright.jsx        # Información de derechos de autor
│   ├── pages/                   # Componentes de páginas
│   │   ├── HomePage.jsx         # Página principal con CRUD completo
│   │   ├── ContactDetailPage.jsx # Detalle de contacto individual
│   │   ├── AboutPage.jsx        # Información del proyecto
│   │   └── NotFoundPage.jsx     # Página 404 con redirección
│   ├── services/                # Servicios de integración
│   │   └── contactService.js    # API calls (GET, POST, PUT, DELETE)
│   ├── utils/                   # Utilidades
│   │   ├── storage.js           # Funciones de localStorage (favoritos)
│   │   └── initializer.js       # Inicialización de la app
│   ├── App.jsx                  # Configuración de rutas (React Router)
│   ├── main.jsx                 # Punto de entrada con BrowserRouter
│   ├── App.css                  # Estilos de App
│   └── index.css                # Estilos globales
├── .env                         # Variables de entorno (API URL)
├── .env.example                 # Ejemplo de variables de entorno
├── index.html                   # HTML principal
├── package.json                 # Dependencias y scripts
├── vite.config.js               # Configuración de Vite
├── eslint.config.js             # Configuración de ESLint
└── README.md                    # Este archivo
```

## Instalación y Uso

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd contact-manager-lab08
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto:
```bash
VITE_API_URL=https://entermocks.vercel.app/api/contacts
```

### 4. Ejecutar el servidor de desarrollo
```bash
npm run dev
```

### 5. Abrir en el navegador
Visita la URL mostrada en la terminal (generalmente `http://localhost:5173`)

### Comandos Disponibles
```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Construye la aplicación para producción
npm run preview  # Previsualiza el build de producción
npm run lint     # Ejecuta ESLint para verificar el código
```

## Descripción de Rutas

| Ruta | Componente | Descripción |
| :--- | :--- | :--- |
| `/` | `HomePage` | Muestra la lista de contactos. |
| `/about` | `AboutPage` | Información sobre la aplicación. |
| `/contact/:id` | `ContactDetailPage` | Muestra los detalles del contacto con el ID especificado. |
| `*` | `NotFoundPage` | Captura cualquier ruta no definida y muestra un error 404. |

## Detalles de Implementación

### Arquitectura y Patrones

#### Service Layer (`contactService.js`)
Centraliza todas las llamadas a la API REST:
- `fetchContacts()`: GET - Obtiene todos los contactos
- `createContact(data)`: POST - Crea un nuevo contacto
- `updateContact(id, data)`: PUT - Actualiza un contacto existente
- `deleteContact(id)`: DELETE - Elimina un contacto
- `getErrorMessage(error)`: Procesa errores y retorna mensajes amigables

Cada función incluye:
- Manejo de errores con try/catch
- Logging para debugging
- Validación de respuestas HTTP
- Mensajes descriptivos de éxito/error

#### Validación de Formularios
Implementación avanzada con estado `touched`:
```javascript
const [touched, setTouched] = useState({
  fullname: false,
  phonenumber: false,
  email: false,
  type: false
});

function handleBlur(e) {
  const { name } = e.target;
  setTouched(prev => ({ ...prev, [name]: true }));
}

function validateField(fieldName, value) {
  // Reglas de validación específicas por campo
}
```

Características:
- Errores solo aparecen después de `onBlur`
- Bordes rojos (#f44336) para campos inválidos
- Bordes verdes (#4caf50) para campos válidos
- Mensajes de error específicos por tipo de error
- Validación antes de submit

#### Sistema de Favoritos (`storage.js`)
Módulo separado para gestión de localStorage:
```javascript
const FAVORITES_KEY = 'agenda_favorites';

export function getFavorites() { /* ... */ }
export function saveFavorites(favoriteIds) { /* ... */ }
export function toggleFavorite(contactId) { /* ... */ }
```

Integración en HomePage:
```javascript
const [favoriteIds, setFavoriteIds] = useState([]);

useEffect(() => {
  const savedFavorites = getFavorites();
  setFavoriteIds(savedFavorites);
}, []);

function handleToggleFavorite(contactId) {
  const newFavorites = toggleFavorite(contactId);
  setFavoriteIds(newFavorites);
}
```

#### Búsqueda y Filtrado (`ContactList.jsx`)
Flujo de datos en cascada:
```javascript
// 1. Filtrar por búsqueda
const filteredBySearch = searchQuery.trim()
  ? contacts.filter(c => c.fullname.toLowerCase().includes(searchQuery.toLowerCase()))
  : contacts;

// 2. Filtrar por favoritos
const filteredByFavorites = showOnlyFavorites
  ? filteredBySearch.filter(c => favoriteIds.includes(c.id))
  : filteredBySearch;

// 3. Ordenar alfabéticamente
const sortedContacts = [...filteredByFavorites].sort((a, b) => {
  const comparison = a.fullname.localeCompare(b.fullname, 'es');
  return sortOrder === 'asc' ? comparison : -comparison;
});
```

#### Persistencia de Preferencias
useEffect para guardar automáticamente:
```javascript
useEffect(() => {
  localStorage.setItem('contacts_search_query', searchQuery);
}, [searchQuery]);

useEffect(() => {
  localStorage.setItem('contacts_sort_order', sortOrder);
}, [sortOrder]);
```

#### Enrutamiento (`App.jsx` y `main.jsx`)
- `main.jsx`: Envuelve la app en `<BrowserRouter>`
- `App.jsx`: Define `<Routes>` con rutas dinámicas
- `Navbar.jsx`: Usa `<NavLink>` con clase `.active-link` para ruta activa
- Scroll suave al hacer clic en Home: `onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}`

#### Modal de Confirmación (`DeleteConfirmModal.jsx`)
Modal custom (no window.confirm):
- Overlay con fondo oscuro semitransparente
- Mensaje personalizado: "¿Estás seguro de eliminar a [nombre]?"
- Advertencia: "Esta acción no se puede deshacer"
- Dos botones: Cancelar (gris) y Eliminar (rojo)
- Estado de carga durante eliminación
- z-index alto (2000) para aparecer sobre otros elementos

## API Utilizada

**Base URL:** `https://entermocks.vercel.app/api/contacts`

### Endpoints
- `GET /api/contacts` - Obtener todos los contactos
- `POST /api/contacts` - Crear nuevo contacto
- `PUT /api/contacts/:id` - Actualizar contacto existente (simulado)
- `DELETE /api/contacts/:id` - Eliminar contacto

### Estructura de Datos
```json
{
  "id": 1,
  "fullname": "Juan Pérez",
  "phonenumber": "987654321",
  "email": "juan@example.com",
  "type": "trabajo",
  "company": "Empresa XYZ",
  "birthday": "1990-01-15"
}
```

## LocalStorage

La aplicación utiliza localStorage para persistir:

| Clave | Descripción | Ejemplo |
|-------|-------------|---------|
| `agenda_favorites` | IDs de contactos favoritos | `[1, 5, 12, 23]` |
| `contacts_search_query` | Último término de búsqueda | `"María"` |
| `contacts_sort_order` | Preferencia de ordenamiento | `"asc"` o `"desc"` |

## Funcionalidades Destacadas

### Validación en Tiempo Real
- ✅ Feedback inmediato mientras el usuario interactúa
- ✅ Prevención de envíos inválidos
- ✅ Mensajes descriptivos y claros

### UX Mejorada
- ✅ Estados de carga visibles
- ✅ Mensajes de éxito/error contextuales
- ✅ Animaciones suaves (scroll, hover effects)
- ✅ Contador dinámico de resultados
- ✅ Mensajes adaptativos según contexto

### Manejo de Errores
- ✅ Try/catch en todas las operaciones asíncronas
- ✅ Mensajes de error amigables
- ✅ Botones de reintentar en caso de error
- ✅ Logging para debugging

## Notas Técnicas

- La API mock no persiste los datos de DELETE y UPDATE realmente
- La aplicación maneja estados locales para reflejar cambios inmediatamente
- Se usa `refreshKey` para forzar actualización de la lista después de operaciones CRUD
- Los favoritos SÍ persisten en localStorage del navegador
- Las preferencias de búsqueda y ordenamiento también persisten

## Mejoras Futuras Posibles

- [ ] Autenticación de usuarios
- [ ] Edición en línea de contactos
- [ ] Exportar contactos a CSV/JSON
- [ ] Importar contactos desde archivo
- [ ] Categorías personalizadas
- [ ] Vista de calendario con cumpleaños
- [ ] Búsqueda avanzada con múltiples campos
- [ ] Modo oscuro (dark mode)
- [ ] PWA (Progressive Web App)

## Licencia

Este proyecto fue creado con fines educativos para el curso Code 301.

## Autor

Desarrollado por **Jorge Gil**
**Laboratorio 08** - Code 301
Enero 2026

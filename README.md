# Contact Manager

## Descripción
**Contact Manager** es una aplicación web desarrollada con **React**, **Vite** y **React Router** que permite gestionar y navegar entre una lista de contactos. Esta versión evolucionada incluye navegación entre múltiples páginas, detalles de contactos y manejo de rutas no encontradas (404).

Este proyecto fue creado con fines educativos para demostrar el uso de enrutamiento en el lado del cliente (Client-Side Routing) con `react-router-dom`.

## Características Principales
- **Navegación Multi-página:** Uso de `react-router-dom` para navegar entre Inicio, Acerca de y Detalles de Contacto sin recargar la página.
- **Lista de Contactos (Home):** Visualización de todos los contactos disponibles con enlaces a sus detalles.
- **Detalle de Contacto:** Página dinámica (`/contact/:id`) que muestra información específica de un contacto.
- **Navegación entre Contactos:** Botones "Anterior" y "Siguiente" en la vista de detalle para navegar rápidamente entre registros.
- **Página 404:** Manejo de rutas inexistentes con una cuenta regresiva automática que redirige al usuario a la página de inicio.
- **Barra de Navegación:** Componente `Navbar` persistente con indicadores de ruta activa.

## Tecnologías Utilizadas
- **React:** Biblioteca de JavaScript para construir interfaces de usuario.
- **React Router DOM:** Biblioteca estándar para el enrutamiento en aplicaciones React.
- **Vite:** Herramienta de construcción rápida.
- **JavaScript (ES6+):** Lógica del cliente.
- **CSS:** Estilos para el diseño y feedback visual (enlaces activos).

## Estructura del Proyecto

El proyecto sigue una estructura organizada por páginas y componentes:

```
contact-manager/
├── public/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Navbar.jsx       # Barra de navegación principal
│   │   ├── ContactCard.jsx  # (Componente de tarjeta - uso interno)
│   │   ├── Copyright.jsx    # Componente de pie de página
│   │   ├── Footer.jsx       # Pie de página global
│   │   └── Header.jsx       # Encabezado (si aplica)
│   ├── pages/               # Componentes que actúan como páginas completas
│   │   ├── HomePage.jsx          # Página de inicio (Lista de contactos)
│   │   ├── ContactDetailPage.jsx # Página de detalle individual
│   │   ├── AboutPage.jsx         # Página de información "Acerca de"
│   │   └── NotFoundPage.jsx      # Página de error 404
│   ├── App.jsx              # Configuración de rutas principales
│   ├── main.jsx             # Punto de entrada con BrowserRouter
│   └── index.css            # Estilos globales
├── index.html
├── package.json
└── vite.config.js
```

## Instalación y Uso

1.  **Instalar dependencias:**
    ```bash
    npm install
    ```

2.  **Ejecutar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```

3.  **Abrir en el navegador:**
    Visita la URL mostrada en la terminal (ej. `http://localhost:5173` o `http://localhost:5175`).

## Descripción de Rutas

| Ruta | Componente | Descripción |
| :--- | :--- | :--- |
| `/` | `HomePage` | Muestra la lista de contactos. |
| `/about` | `AboutPage` | Información sobre la aplicación. |
| `/contact/:id` | `ContactDetailPage` | Muestra los detalles del contacto con el ID especificado. |
| `*` | `NotFoundPage` | Captura cualquier ruta no definida y muestra un error 404. |

## Detalles de Implementación

### Enrutamiento (`App.jsx` y `main.jsx`)
La aplicación está envuelta en un `BrowserRouter` en `main.jsx`. En `App.jsx`, se definen las `Routes` que renderizan diferentes componentes según la URL actual.

### Navegación (`Navbar.jsx`)
Utiliza el componente `NavLink` de React Router para proporcionar feedback visual (clase `.active-link`) cuando el usuario se encuentra en una ruta específica.

### Página de Detalle (`ContactDetailPage.jsx`)
Utiliza el hook `useParams` para obtener el ID del contacto de la URL y busca la información correspondiente. También implementa navegación programática con `useNavigate` para los botones de "Anterior" y "Siguiente".

### Manejo de Errores (`NotFoundPage.jsx`)
Utiliza `useEffect` y `setInterval` para crear una cuenta regresiva visual, y `setTimeout` junto con `useNavigate` para redirigir automáticamente al usuario al inicio después de 5 segundos.

## Autor
Desarrollado por **Jorge Gil**.

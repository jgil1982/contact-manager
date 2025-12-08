# Contact Manager

## Descripción
**Contact Manager** es una aplicación web desarrollada con **React** y **Vite** que permite gestionar una lista de contactos de manera sencilla. Los usuarios pueden visualizar sus contactos, agregar nuevos registros y eliminar los que ya no necesiten.

Este proyecto fue creado con fines educativos para demostrar el uso de componentes en React, el manejo de estado con `useState`, y la composición de interfaces de usuario.

## Características Principales
- **Visualización de Contactos:** Muestra una lista de tarjetas con la información de cada contacto (nombre, teléfono y si es favorito).
- **Agregar Contacto:** Funcionalidad para añadir nuevos contactos a la lista (actualmente genera datos de prueba).
- **Eliminar Contacto:** Permite borrar contactos individuales de la lista.
- **Contador de Favoritos:** Muestra en tiempo real cuántos contactos están marcados como favoritos.
- **Diseño Modular:** La interfaz está dividida en componentes reutilizables (`Header`, `ContactList`, `ContactCard`, `Footer`, `Copyright`).

## Tecnologías Utilizadas
- **React:** Biblioteca de JavaScript para construir interfaces de usuario.
- **Vite:** Herramienta de construcción rápida para proyectos web modernos.
- **JavaScript (ES6+):** Lógica del cliente.
- **CSS:** Estilos en línea y hojas de estilo para el diseño.

## Estructura del Proyecto

El proyecto sigue una estructura estándar de Vite + React:

```
contact-manager/
├── public/              # Archivos estáticos públicos
├── src/
│   ├── components/      # Componentes reutilizables de React
│   │   ├── ContactCard.jsx   # Tarjeta de información de un contacto
│   │   ├── ContactList.jsx   # Lista que renderiza los contactos
│   │   ├── Copyright.jsx     # Componente para el año de copyright
│   │   ├── Footer.jsx        # Pie de página con información del desarrollador
│   │   └── Header.jsx        # Encabezado de la aplicación
│   ├── App.jsx          # Componente principal y lógica de estado
│   ├── main.jsx         # Punto de entrada de la aplicación
│   └── index.css        # Estilos globales
├── index.html           # Archivo HTML principal
├── package.json         # Dependencias y scripts del proyecto
└── vite.config.js       # Configuración de Vite
```

## Instalación y Uso

Sigue estos pasos para ejecutar el proyecto en tu máquina local:

1.  **Clonar el repositorio (o descargar los archivos):**
    Asegúrate de tener los archivos del proyecto en tu equipo.

2.  **Instalar dependencias:**
    Abre una terminal en la carpeta raíz del proyecto y ejecuta:
    ```bash
    npm install
    ```

3.  **Ejecutar el servidor de desarrollo:**
    Inicia la aplicación con el siguiente comando:
    ```bash
    npm run dev
    ```

4.  **Abrir en el navegador:**
    La terminal mostrará una URL (generalmente `http://localhost:5173/`). Abre esa dirección en tu navegador web para ver la aplicación.

## Componentes Detallados

### `App.jsx`
Es el componente raíz que gestiona el estado global de la lista de contactos (`contacts`). Contiene las funciones `handleAddContact` para agregar nuevos elementos y `handleDeleteContact` para eliminarlos.

### `ContactList.jsx`
Recibe la lista de contactos como `prop` y se encarga de iterar sobre ella para renderizar un componente `ContactCard` por cada contacto. También incluye el botón de eliminar.

### `ContactCard.jsx`
Componente de presentación que muestra los detalles de un contacto específico: nombre, teléfono y estado de favorito.

### `Header.jsx`
Muestra el título de la aplicación y un subtítulo descriptivo con estilos personalizados.

### `Footer.jsx` y `Copyright.jsx`
Muestran la información del desarrollador y el año actual de forma dinámica en el pie de página.

## Autor
Desarrollado por **Jorge Gil**.

import { Link } from 'react-router-dom';

export default function AboutPage() {
    return (
        <div style={{
            maxWidth: '800px',
            margin: '0 auto',
            padding: '20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            color: '#333'
        }}>
            <h1 style={{ color: '#1976d2' }}>📇 Acerca de Contact Manager</h1>

            <div style={{ textAlign: 'left', lineHeight: '1.8' }}>
                <h2>🎯 Descripción</h2>
                <p>
                    <strong>Contact Manager</strong> es una aplicación web completa desarrollada con React, Vite y React Router
                    que permite gestionar contactos de manera eficiente con validación avanzada de formularios.
                </p>

                <h2>✨ Características Principales</h2>
                <ul>
                    <li>📝 <strong>CRUD Completo:</strong> Crear, leer, actualizar contactos</li>
                    <li>✅ <strong>Validación Avanzada:</strong> Validación en tiempo real con feedback visual</li>
                    <li>🔄 <strong>Navegación:</strong> React Router para navegación entre páginas</li>
                    <li>🌐 <strong>API REST:</strong> Integración con API externa para persistencia de datos</li>
                    <li>🎨 <strong>UX Mejorada:</strong> Bordes rojos/verdes, mensajes descriptivos</li>
                </ul>

                <h2>🛠️ Tecnologías Utilizadas</h2>
                <ul>
                    <li><strong>React 19.2.0:</strong> Biblioteca de interfaz de usuario</li>
                    <li><strong>React Router DOM 7.11.0:</strong> Enrutamiento del lado del cliente</li>
                    <li><strong>Vite 7.2.4:</strong> Herramienta de construcción rápida</li>
                    <li><strong>JavaScript ES6+:</strong> Sintaxis moderna de JavaScript</li>
                </ul>

                <h2>📚 Laboratorio 08 - Code 301</h2>
                <p>
                    Este proyecto fue desarrollado como parte del <strong>Laboratorio 08</strong> del curso
                    Code 301, demostrando competencias en:
                </p>
                <ul>
                    <li>Validación avanzada de formularios con estado <code>touched</code></li>
                    <li>Manejo de estado complejo con React Hooks</li>
                    <li>Integración con APIs REST</li>
                    <li>Enrutamiento con React Router</li>
                    <li>Mejores prácticas de UX y accesibilidad</li>
                </ul>

                <h2>👤 Desarrollador</h2>
                <p><strong>Jorge Gil</strong></p>
                <p style={{ color: '#666', fontSize: '14px' }}>Versión 1.0.0 - Enero 2026</p>

                <div style={{ marginTop: '30px', textAlign: 'center' }}>
                    <Link
                        to="/"
                        style={{
                            display: 'inline-block',
                            padding: '12px 24px',
                            backgroundColor: '#1976d2',
                            color: 'white',
                            textDecoration: 'none',
                            borderRadius: '4px',
                            fontWeight: '500'
                        }}
                    >
                        ← Volver al Inicio
                    </Link>
                </div>
            </div>
        </div>
    );
}

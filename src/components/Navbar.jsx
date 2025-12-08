import { NavLink } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav
            style={{
                display: 'flex',
                gap: '20px',
                padding: '15px',
                backgroundColor: '#f5f5f5',
                marginBottom: '20px',
                borderRadius: '8px',
            }}
        >
            <NavLink
                to="/"
                className={({ isActive }) => (isActive ? 'active-link' : 'inactive-link')}
            >
                🏠 Home
            </NavLink>

            <NavLink
                to="/about"
                className={({ isActive }) => (isActive ? 'active-link' : 'inactive-link')}
            >
                ℹ️ About
            </NavLink>
        </nav>
    );
}



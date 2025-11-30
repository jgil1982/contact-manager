import Copyright from "./Copyright";

export default function Footer() {
    const footerStyle = {
        marginTop: "40px",
        padding: "20px",
        textAlign: "center",
        borderTop: "1px solid #ddd",
        fontSize: "14px",
        color: "#555",
    };

    return (
        <footer style={footerStyle}>
            <p>Desarrollado por Jorge Gil</p>
            <p>📧 Email: jorgegil@email.com</p>
            <p>📱 Teléfono: +52 555-9876</p>

            {/* Llamamos al componente Copyright */}
            <Copyright />
        </footer>
    );
}

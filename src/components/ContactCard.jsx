export default function ContactCard() {

    const cardStyle = {
        border: "2px solid #ccc",
        borderRadius: "10px",
        padding: "15px",
        marginBottom: "15px",
        width: "250px",
        backgroundColor: "#f9f9f9"
    };

    const nameStyle = {
        color: "#2c3e50",
        marginBottom: "8px"
    };

    return (
        <div style={cardStyle}>
            <h3 style={nameStyle}>Jorge Gil</h3>
            <p>📱 Teléfono: +52 555-9876</p>
            <p>✉️ Email: jorgegil@email.com</p>
        </div>
    );
}

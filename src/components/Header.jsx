export default function Header() {

    const headerStyle = {
        backgroundColor: "#4a90e2",
        color: "white",
        padding: "20px",
        textAlign: "center",
        borderRadius: "8px",
        marginBottom: "20px"
    };

    return (
        <header style={headerStyle}>
            <h1>📞 Contact Manager</h1>
            <p>Mis contactos importantes</p>
        </header>
    );
}

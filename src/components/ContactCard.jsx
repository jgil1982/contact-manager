export default function ContactCard({ name, phone, isFavorite }) {
    return (
        <div
            style={{
                backgroundColor: "white",
                padding: "1rem",
                borderRadius: "10px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                marginBottom: "1rem"
            }}
        >
            <h3>{name}</h3>
            <p>Teléfono: {phone}</p>
            <p>Favorito: {isFavorite ? "Sí" : "No"}</p>
        </div>
    );
}


export default function ContactCard({ name, phone }) {
    return (
        <div
            style={{
                border: "1px solid #ddd",
                padding: "15px",
                margin: "10px 0",
                borderRadius: "8px"
            }}
        >
            <h3 style={{ color: '#000' }}>{name}</h3>
            <p style={{ color: '#333' }}>{phone}</p>
        </div>
    );
}




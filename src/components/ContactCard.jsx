import { useNavigate } from "react-router-dom";

export default function ContactCard({ contact }) {
    const navigate = useNavigate();

    function handleClick() {
        navigate(`/contact/${contact.id}`);
    }

    return (
        <div
            onClick={handleClick}
            style={{
                border: "1px solid #ddd",
                padding: "15px",
                margin: "10px 0",
                borderRadius: "8px",
                cursor: "pointer"
            }}
        >
            <h3>{contact.name}</h3>
            <p>{contact.phone}</p>
        </div>
    );
}



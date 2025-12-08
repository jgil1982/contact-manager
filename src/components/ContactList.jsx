import ContactCard from './ContactCard';

export default function ContactList({ contacts, onDeleteContact }) {
    if (contacts.length === 0) {
        return <p>No hay contactos</p>;
    }

    return (
        <div>
            {contacts.map(function (contact) {
                return (
                    <div
                        key={contact.id}
                        style={{
                            border: "1px solid #ddd",
                            padding: "10px",
                            marginBottom: "10px",
                            borderRadius: "6px"
                        }}
                    >
                        <ContactCard
                            name={contact.name}
                            phone={contact.phone}
                            isFavorite={contact.isFavorite}
                        />

                        <button
                            onClick={function () { onDeleteContact(contact.id); }}
                            style={{
                                backgroundColor: "red",
                                color: "white",
                                padding: "6px 10px",
                                border: "none",
                                borderRadius: "4px",
                                cursor: "pointer",
                                marginTop: "8px"
                            }}
                        >
                            Eliminar
                        </button>
                    </div>
                );
            })}
        </div>
    );
}



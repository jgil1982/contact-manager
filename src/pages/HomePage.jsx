import ContactList from '../components/ContactList';

export default function HomePage() {
    // Para el laboratorio, iniciamos sin contactos
    const contacts = [];

    return (
        <div>
            <h1>Mis Contactos</h1>

            <ContactList
                contacts={contacts}
                onDeleteContact={(id) => console.log('delete contact', id)}
            />
        </div>
    );
}


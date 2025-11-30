import ContactCard from "./ContactCard";

export default function ContactList() {
    const listStyle = {
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        justifyContent: "center",
        marginTop: "20px",
    };

    return (
        <section style={listStyle}>
            <ContactCard />
            <ContactCard />
            <ContactCard />
        </section>
    );
}

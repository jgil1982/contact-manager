export default function Copyright() {
    const year = new Date().getFullYear();

    return (
        <p style={{ marginTop: "20px", fontStyle: "italic" }}>
            © Jorge — {year}
        </p>
    );
}

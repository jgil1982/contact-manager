import Header from "./components/Header";
import ContactList from "./components/ContactList";
import Footer from "./components/Footer";

export default function App() {
  const appStyle = {
    padding: "20px",
    fontFamily:
      "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    background:
      "linear-gradient(180deg, #9be7ff 0%, #e0f7fa 40%, #ffffff 100%)",
    minHeight: "100vh",
  };

  return (
    <div style={appStyle}>
      <Header />
      <ContactList />
      <Footer />
    </div>
  );
}






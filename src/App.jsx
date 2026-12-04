import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "./LanguageContext.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Gallery from "./pages/Gallery.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import Services from "./pages/Services.jsx";
import { ThemeProvider } from "./ThemeContext.jsx";

function AppRoutes() {
  return (
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ThemeProvider>
          <div className="app-shell">
            <Navbar />
            <AppRoutes />
            <Footer />
            <WhatsAppButton showPhone />
          </div>
        </ThemeProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

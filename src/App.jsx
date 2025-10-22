import Header from './pages/Header.jsx';
import Footer from './pages/Footer.jsx';
import Contact from "./pages/Contact.jsx";
import Profile from "./pages/Profile.jsx";
import About from "./pages/About.jsx";

function App() {

  return (
      <>
          <Header />
          <main>
              <section id="profile"><Profile /></section>
              <section id="about"><About /></section>
              <section id="contact"><Contact /></section>
          </main>
          <Footer />
      </>

  );
}

export default App

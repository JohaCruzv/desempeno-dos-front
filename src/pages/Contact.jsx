import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactInfo from "../components/ContactInfo";
import ContactForm from "../components/ContactForm";

function Contact() {
  return (
    <>
      <Header />
      <div className="grid lg:grid-cols-2 gap-12 p-10">
        <ContactInfo />
        <ContactForm />
      </div>
      <Footer />
    </>
  );
}

export default Contact;
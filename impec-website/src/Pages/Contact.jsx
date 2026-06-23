import ContactForm from "../components/ContactForm/ContactForm";
import ContactMessage from "../components/ContactMessage/ContactMessage";

export default function Contact() {
    return (
        <div className="background-color">
            <div className="contact-flex-container">
                <ContactMessage/>
                <ContactForm/>
            </div>
        </div>
    )
}
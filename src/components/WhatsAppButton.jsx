import { MessageCircle } from 'lucide-react';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
    return (
        <a
            href="https://wa.me/12345678900"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
            aria-label="Contact us on WhatsApp"
        >
            <MessageCircle size={28} />
        </a>
    );
};

export default WhatsAppButton;

import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Building2, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col brand-col">
                        <Link to="/" className="footer-brand">
                            <Building2 className="brand-icon" />
                            <span className="brand-text">SR Enterprises</span>
                        </Link>
                        <p className="footer-desc">
                            Your trusted partner in finding the perfect property. We bring you the most luxurious and affordable homes across the country.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-link"><Facebook size={20} /></a>
                            <a href="#" className="social-link"><Twitter size={20} /></a>
                            <a href="#" className="social-link"><Instagram size={20} /></a>
                            <a href="#" className="social-link"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-title">Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/properties">Properties</Link></li>
                            <li><Link to="/services">Services</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-title">Services</h4>
                        <ul className="footer-links">
                            <li><Link to="/services">Buying Property</Link></li>
                            <li><Link to="/services">Selling Property</Link></li>
                            <li><Link to="/services">Rental Services</Link></li>
                            <li><Link to="/services">Investment Consulting</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-title">Contact Us</h4>
                        <ul className="contact-info">
                            <li>
                                <MapPin size={18} className="contact-icon" />
                                <span>123 Elite Towers, Business Bay, City</span>
                            </li>
                            <li>
                                <Phone size={18} className="contact-icon" />
                                <span>+1 234 567 8900</span>
                            </li>
                            <li>
                                <Mail size={18} className="contact-icon" />
                                <span>info@srenterprises.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} SR Enterprises. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

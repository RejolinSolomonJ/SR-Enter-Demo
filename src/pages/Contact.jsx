import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Pages.css';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for contacting SR Enterprises. We will get back to you shortly.');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    return (
        <div className="page-container">
            <div className="page-header bg-gradient-primary">
                <div className="container text-center text-white">
                    <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-white mb-2">Get In Touch</motion.h1>
                    <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="page-subtitle">We would love to hear from you</motion.p>
                </div>
            </div>

            <div className="section bg-light">
                <div className="container">
                    <div className="contact-grid">

                        {/* Contact Info */}
                        <motion.div
                            className="contact-info-wrapper"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="mb-4 text-primary">Contact Information</h2>
                            <p className="text-muted mb-5">Have questions about our properties or services? Our team is ready to help you every step of the way.</p>

                            <div className="contact-details">
                                <div className="contact-item">
                                    <div className="icon-wrapper">
                                        <MapPin size={24} className="text-secondary" />
                                    </div>
                                    <div>
                                        <h4>Office Address</h4>
                                        <p className="text-muted">123 Elite Towers, Business Bay<br />Metropolis City, NY 10001</p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="icon-wrapper">
                                        <Phone size={24} className="text-secondary" />
                                    </div>
                                    <div>
                                        <h4>Phone Number</h4>
                                        <p className="text-muted">+1 (234) 567-8900<br />+1 (234) 567-8901 (Fax)</p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="icon-wrapper">
                                        <Mail size={24} className="text-secondary" />
                                    </div>
                                    <div>
                                        <h4>Email Address</h4>
                                        <p className="text-muted">info@srenterprises.com<br />support@srenterprises.com</p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="icon-wrapper">
                                        <Clock size={24} className="text-secondary" />
                                    </div>
                                    <div>
                                        <h4>Working Hours</h4>
                                        <p className="text-muted">Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 10:00 AM - 2:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div
                            className="glass-card p-5"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="mb-4 text-primary">Send us a Message</h2>
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-row">
                                    <div className="input-group">
                                        <label>Full Name</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            placeholder="John Doe"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label>Email Address</label>
                                        <input
                                            type="email"
                                            className="input-field"
                                            placeholder="john@example.com"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="input-group">
                                        <label>Phone Number</label>
                                        <input
                                            type="tel"
                                            className="input-field"
                                            placeholder="+1 (555) 000-0000"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label>Subject</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            placeholder="Property Inquiry"
                                            required
                                            value={formData.subject}
                                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label>Message</label>
                                    <textarea
                                        className="input-field"
                                        rows={6}
                                        placeholder="How can we help you?"
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary btn-lg mt-3 w-100">Send Message</button>
                            </form>
                        </motion.div>
                    </div>

                    {/* Map */}
                    <motion.div
                        className="glass-card mt-5 map-container"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s"
                            width="100%"
                            height="450"
                            style={{ border: 0, display: 'block' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade">
                        </iframe>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;

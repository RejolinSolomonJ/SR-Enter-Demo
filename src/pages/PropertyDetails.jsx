import { useParams, Link } from 'react-router-dom';
import { MapPin, BedDouble, Bath, Square, CheckCircle, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import './Pages.css';
import './PropertyDetails.css';

const allProperties = [
    { id: 1, title: "Skyline Luxury Penthouse", location: "Downtown Metropolis", price: 2500000, beds: 4, baths: 3, area: 3200, type: "Penthouse", status: "For Sale", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", desc: "Experience luxury living in this spacious penthouse. Featuring stunning panoramic city views, high ceilings, a state-of-the-art kitchen, and exclusive access to a rooftop infinity pool.", amenities: ["Infinity Pool", "24/7 Concierge", "Private Elevator", "Smart Home System", "Gym Access", "Wine Cellar"] },
    { id: 2, title: "Oceanview Villa", location: "Coastal Bay, CA", price: 4800000, beds: 5, baths: 4.5, area: 5400, type: "Villa", status: "For Sale", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", desc: "A breathtaking villa sitting on the edge of the pacific. Wake up to the sound of waves in this modern architectural masterpiece.", amenities: ["Private Beach Access", "Heated Pool", "Outdoor Kitchen", "Home Theater", "Guest House"] },
    { id: 3, title: "Modern Suburban Family Home", location: "Pine Hills Estate", price: 850000, beds: 3, baths: 2, area: 2100, type: "House", status: "For Rent", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", desc: "Perfect family home in a quiet, highly sought-after neighborhood with excellent schools. Features a large backyard and recent renovations.", amenities: ["Large Backyard", "2-Car Garage", "Updated Kitchen", "Security System", "Walk-in Closets"] },
    { id: 4, title: "Urban Tech Loft", location: "Silicon Valley, CA", price: 1250000, beds: 2, baths: 2, area: 1500, type: "Apartment", status: "For Sale", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", desc: "A sleek, industrial-style loft near major tech hubs. Great for professionals looking for a modern aesthetic.", amenities: ["Exposed Brick", "High Ceilings", "Fitness Center", "Co-working Space", "EV Charging"] },
    { id: 5, title: "Lakeside Cozy Cabin", location: "Lake Tahoe", price: 650000, beds: 3, baths: 2, area: 1800, type: "House", status: "For Rent", image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", desc: "Cozy cabin steps away from the lake. Enjoy year-round activities from boating in summer to skiing in winter.", amenities: ["Fireplace", "Dock Access", "Wood Accents", "Wrap-around Porch", "Hot Tub"] },
    { id: 6, title: "High-Rise Studio", location: "Manhattan, NY", price: 950000, beds: 1, baths: 1, area: 800, type: "Apartment", status: "For Sale", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", desc: "Luxury living in the heart of the city. High-end finishes and spectacular views of the skyline.", amenities: ["Doorman", "Rooftop Terrace", "In-unit Laundry", "City Views", "Gym"] }
];

const PropertyDetails = () => {
    const { id } = useParams();
    const property = allProperties.find(p => p.id === parseInt(id));

    if (!property) {
        return (
            <div className="page-container d-flex align-center justify-center p-5 mt-5">
                <h2>Property not found.</h2>
                <Link to="/properties" className="btn btn-primary mt-3">Back to Properties</Link>
            </div>
        );
    }

    return (
        <div className="page-container property-details-page">
            {/* Property Hero */}
            <div className="property-hero">
                <img src={property.image} alt={property.title} className="property-hero-img" />
                <div className="property-hero-overlay"></div>
                <div className="container property-hero-content">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
                        <span className="badge badge-secondary">{property.status}</span>
                        <span className="badge badge-primary ml-2">{property.type}</span>
                        <h1 className="text-white mt-2 mb-1">{property.title}</h1>
                        <div className="property-location text-light d-flex align-center gap-2">
                            <MapPin size={20} className="text-secondary" />
                            <span>{property.location}</span>
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="section bg-light">
                <div className="container">
                    <div className="details-grid">
                        {/* Main Content */}
                        <div className="main-details">
                            <div className="glass-card p-4 mb-4">
                                <div className="price-tag text-primary h2 mb-3">${property.price.toLocaleString()}</div>

                                <div className="features-bar d-flex justify-between border-top border-bottom py-3 mb-4">
                                    <div className="feature-item d-flex align-center gap-2">
                                        <BedDouble size={24} className="text-secondary" />
                                        <div>
                                            <strong>{property.beds}</strong> <span className="text-muted">Beds</span>
                                        </div>
                                    </div>
                                    <div className="feature-item d-flex align-center gap-2">
                                        <Bath size={24} className="text-secondary" />
                                        <div>
                                            <strong>{property.baths}</strong> <span className="text-muted">Baths</span>
                                        </div>
                                    </div>
                                    <div className="feature-item d-flex align-center gap-2">
                                        <Square size={24} className="text-secondary" />
                                        <div>
                                            <strong>{property.area}</strong> <span className="text-muted">sqft</span>
                                        </div>
                                    </div>
                                </div>

                                <h3 className="mb-3">Description</h3>
                                <p className="text-muted mb-4" style={{ lineHeight: 1.8 }}>{property.desc}</p>

                                <h3 className="mb-3">Amenities & Features</h3>
                                <div className="amenities-grid">
                                    {property.amenities.map((amenity, i) => (
                                        <div key={i} className="amenity-item d-flex align-center gap-2">
                                            <CheckCircle size={18} className="text-secondary" />
                                            <span>{amenity}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="glass-card p-4 mb-4">
                                <h3 className="mb-3">Location on Map</h3>
                                <div className="map-placeholder">
                                    <iframe
                                        src={`https://www.google.com/maps/embed/v1/place?q=${encodeURIComponent(property.location)}&key=API_KEY_PLACEHOLDER`}
                                        style={{ border: 0, width: '100%', height: '100%', borderRadius: '8px' }}
                                        allowFullScreen=""
                                        loading="lazy">
                                    </iframe>
                                    <div className="map-overlay-demo p-3 text-center text-muted">
                                        <MapPin size={32} className="text-secondary mb-2 mx-auto" />
                                        <p>Map Integration placeholder.<br /> (Requires Maps API Key)</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar / Contact Agent */}
                        <div className="sidebar">
                            <div className="agent-card glass-card p-4 sticky-top">
                                <h3 className="mb-3">Contact Agent</h3>
                                <div className="agent-info d-flex align-center gap-3 mb-4">
                                    <img src="https://i.pravatar.cc/150?img=11" alt="Agent" className="agent-avatar" />
                                    <div>
                                        <h4 className="mb-1 text-primary">James Anderson</h4>
                                        <p className="text-muted small">Senior Real Estate Agent</p>
                                    </div>
                                </div>

                                <div className="agent-contacts mb-4">
                                    <a href="tel:+12345678900" className="d-flex align-center gap-2 text-muted mb-2 contact-link">
                                        <Phone size={18} className="text-secondary" /> +1 234 567 8900
                                    </a>
                                    <a href="mailto:james@srenterprises.com" className="d-flex align-center gap-2 text-muted contact-link">
                                        <Mail size={18} className="text-secondary" /> james@srenterprises.com
                                    </a>
                                </div>

                                <form className="inquiry-form" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
                                    <div className="input-group">
                                        <input type="text" className="input-field" placeholder="Your Name" required />
                                    </div>
                                    <div className="input-group">
                                        <input type="email" className="input-field" placeholder="Your Email" required />
                                    </div>
                                    <div className="input-group">
                                        <input type="tel" className="input-field" placeholder="Your Phone" required />
                                    </div>
                                    <div className="input-group">
                                        <textarea className="input-field" rows={4} placeholder="I'm interested in this property..." required></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary w-100 mt-2">Send Message</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetails;

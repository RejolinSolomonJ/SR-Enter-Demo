import { Link } from 'react-router-dom';
import { Search, MapPin, Home as HomeIcon, DollarSign, Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import PropertyCard from '../components/PropertyCard';
import './Home.css';

// Mock data for featured properties
const featuredProperties = [
    {
        id: 1,
        title: "Skyline Luxury Penthouse",
        location: "Downtown Metropolis",
        price: 2500000,
        beds: 4,
        baths: 3,
        area: 3200,
        type: "Penthouse",
        status: "For Sale",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "Oceanview Villa",
        location: "Coastal Bay, CA",
        price: 4800000,
        beds: 5,
        baths: 4.5,
        area: 5400,
        type: "Villa",
        status: "For Sale",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Modern Suburban Family Home",
        location: "Pine Hills Estate",
        price: 850000,
        beds: 3,
        baths: 2,
        area: 2100,
        type: "House",
        status: "For Rent",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

const testimonials = [
    {
        id: 1,
        name: "Michael Roberts",
        role: "Homeowner",
        content: "SR Enterprises helped me find the perfect home for my family. Their team's dedication and understanding of the market made the process seamless.",
        rating: 5
    },
    {
        id: 2,
        name: "Sarah Jenkins",
        role: "Real Estate Investor",
        content: "I've worked with many agencies, but the professionalism and premium service of SR Enterprises are unmatched. Highly recommended for luxury investments.",
        rating: 5
    },
    {
        id: 3,
        name: "David Chen",
        role: "First-time Buyer",
        content: "From house viewing to closing the deal, they guided me at every step. Truly a trusted partner in real estate.",
        rating: 5
    }
];

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <motion.h1
                        className="hero-title"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        Find Your <span className="text-secondary">Dream Property</span> <br />
                        with SR Enterprises
                    </motion.h1>
                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Experience luxury, comfort, and unparalleled service in finding your perfect home or next investment.
                    </motion.p>

                    <motion.div
                        className="search-bar-glass"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <div className="search-inputs">
                            <div className="search-field">
                                <MapPin className="search-icon" />
                                <div className="search-field-content">
                                    <label>Location</label>
                                    <input type="text" placeholder="Where do you want to live?" />
                                </div>
                            </div>
                            <div className="search-divider"></div>
                            <div className="search-field">
                                <HomeIcon className="search-icon" />
                                <div className="search-field-content">
                                    <label>Property Type</label>
                                    <select>
                                        <option value="">Any Type</option>
                                        <option value="house">House</option>
                                        <option value="apartment">Apartment</option>
                                        <option value="villa">Villa</option>
                                    </select>
                                </div>
                            </div>
                            <div className="search-divider"></div>
                            <div className="search-field">
                                <DollarSign className="search-icon" />
                                <div className="search-field-content">
                                    <label>Budget</label>
                                    <select>
                                        <option value="">Any Price</option>
                                        <option value="0-500k">$0 - $500k</option>
                                        <option value="500k-1m">$500k - $1M</option>
                                        <option value="1m+">$1M+</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <button className="btn btn-primary search-btn">
                            <Search size={20} />
                            Search
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* About Intro Section */}
            <section className="section bg-light">
                <div className="container intro-grid">
                    <motion.div
                        className="intro-image"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Luxury Real Estate" />
                        <div className="experience-badge">
                            <span className="years">15+</span>
                            <span className="text">Years of<br />Excellence</span>
                        </div>
                    </motion.div>

                    <motion.div
                        className="intro-content"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h4 className="section-subtitle">About SR Enterprises</h4>
                        <h2 className="section-title">We Redefine the Art of Living</h2>
                        <p className="section-desc">
                            SR Enterprises is a premier real estate agency dedicated to providing exceptional properties that match our clients' lifestyle and aspirations. We combine industry expertise with a personalized approach.
                        </p>
                        <ul className="intro-features">
                            <li>Premium property listings across the country</li>
                            <li>Expert guidance in buying, selling, and investing</li>
                            <li>Transparent and hassle-free transactions</li>
                        </ul>
                        <div className="intro-actions">
                            <Link to="/about" className="btn btn-primary">Learn More About Us</Link>
                            <Link to="/contact" className="btn btn-outline">Contact Us</Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Properties */}
            <section className="section">
                <div className="container">
                    <div className="section-header text-center">
                        <h4 className="section-subtitle">Discover Properties</h4>
                        <h2 className="section-title">Featured Listings</h2>
                        <p className="section-desc mx-auto">
                            Explore our handpicked selection of top-tier properties, offering luxurious living spaces and prime locations.
                        </p>
                    </div>

                    <div className="properties-grid">
                        {featuredProperties.map((property, index) => (
                            <motion.div
                                key={property.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <PropertyCard property={property} />
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-4">
                        <Link to="/properties" className="btn btn-primary btn-lg">View All Properties</Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section why-choose-section">
                <div className="container text-center text-white">
                    <h2 className="section-title text-white">Why Choose SR Enterprises</h2>
                    <p className="section-desc mx-auto text-light">We stand out by delivering excellence and trust in every interaction.</p>

                    <div className="features-grid">
                        <motion.div
                            className="feature-card glass-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="feature-icon-wrapper">
                                <Star size={32} />
                            </div>
                            <h3>Premium Quality</h3>
                            <p>We list only the finest properties meeting our high standards of quality.</p>
                        </motion.div>

                        <motion.div
                            className="feature-card glass-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <div className="feature-icon-wrapper">
                                <Search size={32} />
                            </div>
                            <h3>Wide Range</h3>
                            <p>From affordable homes to luxury villas, we have options for every budget.</p>
                        </motion.div>

                        <motion.div
                            className="feature-card glass-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <div className="feature-icon-wrapper">
                                <Quote size={32} />
                            </div>
                            <h3>Trusted Advice</h3>
                            <p>Our experienced agents provide valuable insights to help you decide.</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section bg-light">
                <div className="container">
                    <div className="section-header text-center">
                        <h4 className="section-subtitle">Testimonials</h4>
                        <h2 className="section-title">What Our Clients Say</h2>
                    </div>

                    <div className="testimonials-grid">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                className="testimonial-card"
                                key={testimonial.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className="quote-icon">
                                    <Quote size={40} />
                                </div>
                                <div className="rating">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} size={16} fill="var(--color-secondary)" color="var(--color-secondary)" />
                                    ))}
                                </div>
                                <p className="testimonial-content">"{testimonial.content}"</p>
                                <div className="testimonial-author">
                                    <h4 className="author-name">{testimonial.name}</h4>
                                    <p className="author-role">{testimonial.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;

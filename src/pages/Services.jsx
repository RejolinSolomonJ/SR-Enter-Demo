import { motion } from 'framer-motion';
import { Home, TrendingUp, HandCoins, Building } from 'lucide-react';
import './Pages.css';

const Services = () => {
    const servicesData = [
        {
            icon: <Home size={40} />,
            title: "Buying Property",
            desc: "Find your dream home with our extensive portfolio of premium listings. Our agents provide personalized guidance throughout the entire purchase process, from property viewing to price negotiation and closing.",
            features: ["Personalized Property Search", "Market Analysis & Pricing", "Negotiation Support", "Legal & Documentation Assistance"]
        },
        {
            icon: <HandCoins size={40} />,
            title: "Selling Property",
            desc: "Maximize your property's value with our proven marketing strategies. We ensure your listing reaches the right audience through high-quality photography, virtual tours, and targeted advertising.",
            features: ["Professional Valuation", "High-End Marketing & Styling", "Extensive Buyer Network", "Closing Management"]
        },
        {
            icon: <Building size={40} />,
            title: "Rental Services",
            desc: "Whether you're looking for a short-term luxury rental or a long-term lease, we match tenants with the perfect property. We also offer comprehensive property management for landlords.",
            features: ["Premium Rental Listings", "Tenant Background Checks", "Lease Agreement Management", "Maintenance Coordination"]
        },
        {
            icon: <TrendingUp size={40} />,
            title: "Property Investment Consulting",
            desc: "Build your wealth through strategic real estate investments. Our experts analyze market trends, ROI, and growth potential to help you make informed decisions for your portfolio.",
            features: ["Market Trend Analysis", "ROI Projections", "Portfolio Diversification", "Commercial & Residential Investments"]
        }
    ];

    return (
        <div className="page-container">
            <div className="page-header bg-gradient-primary">
                <div className="container text-center text-white">
                    <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-white mb-2">Our Services</motion.h1>
                    <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="page-subtitle">Comprehensive real estate solutions tailored to your needs</motion.p>
                </div>
            </div>

            <div className="section bg-light">
                <div className="container">
                    <div className="grid-2">
                        {servicesData.map((service, index) => (
                            <motion.div
                                className="glass-card p-5"
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="text-secondary mb-4">{service.icon}</div>
                                <h2 className="mb-3 text-primary">{service.title}</h2>
                                <p className="text-muted mb-4" style={{ lineHeight: 1.8 }}>{service.desc}</p>

                                <h4 className="mb-3 text-primary">What's Included:</h4>
                                <ul className="intro-features" style={{ marginBottom: 0 }}>
                                    {service.features.map((feature, i) => (
                                        <li key={i}>{feature}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>

                    {/* CTA Section */}
                    <motion.div
                        className="glass-card p-5 mt-5 text-center bg-gradient-primary"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-white mb-3">Ready to get started?</h2>
                        <p className="text-light mb-4 mx-auto" style={{ maxWidth: '600px' }}>
                            Contact our team today to discuss your real estate needs and how SR Enterprises can help you achieve your goals.
                        </p>
                        <a href="/contact" className="btn btn-secondary btn-lg">Contact Us Today</a>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Services;

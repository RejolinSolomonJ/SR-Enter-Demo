import { motion } from 'framer-motion';
import { Target, Eye, Shield, Users, Award } from 'lucide-react';
import './Pages.css';

const AboutUs = () => {
    return (
        <div className="page-container">
            {/* Page Header */}
            <div className="page-header bg-gradient-primary">
                <div className="container text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-white mb-2"
                    >
                        About SR Enterprises
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="page-subtitle"
                    >
                        Pioneering luxury real estate since 2008
                    </motion.p>
                </div>
            </div>

            <div className="section">
                <div className="container">
                    <div className="intro-grid">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h4 className="section-subtitle">Company Overview</h4>
                            <h2 className="section-title">Your Trusted Real Estate Partner</h2>
                            <p className="section-desc">
                                SR Enterprises was founded with a unified goal: to offer the finest selection of premium properties across the country while delivering an unmatched level of customer service. With over 15 years in the industry, our experience is solid, and our network of clients and partners is expansive.
                            </p>
                            <p className="section-desc">
                                We pride ourselves on our core values: integrity, excellence, and transparency. Whether negotiating a complex deal, finding a cozy suburban home, or managing a high-worth investment property, we dedicate ourselves to ensuring our clients achieve their goals.
                            </p>
                        </motion.div>

                        <motion.div
                            className="intro-image"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <img src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="About us building" className="rounded-shadow" />
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Mission Vision */}
            <div className="section bg-light">
                <div className="container">
                    <div className="grid-2">
                        <motion.div
                            className="mission-card glass-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <Target size={40} className="text-secondary mb-1" />
                            <h3>Our Mission</h3>
                            <p>To deliver exceptional real estate experiences by combining profound market insights, innovative practices, and an unwavering commitment to our clients' success.</p>
                        </motion.div>

                        <motion.div
                            className="mission-card glass-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <Eye size={40} className="text-secondary mb-1" />
                            <h3>Our Vision</h3>
                            <p>To be the leading real estate firm recognized globally for establishing higher standards of excellence, transforming the way people buy, sell, and rent properties.</p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Team */}
            <div className="section">
                <div className="container">
                    <div className="text-center mb-4">
                        <h4 className="section-subtitle">Our Experts</h4>
                        <h2 className="section-title">Meet The Team</h2>
                    </div>

                    <div className="properties-grid">
                        {[1, 2, 3].map((member, index) => (
                            <motion.div
                                className="team-card glass-card"
                                key={member}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <img src={`https://i.pravatar.cc/300?img=${11 + index}`} alt="Team member" className="team-img" />
                                <div className="team-info">
                                    <h4>{['James Anderson', 'Sophia Mitchell', 'Robert Kiyosaki'][index]}</h4>
                                    <p className="text-secondary">{['CEO & Founder', 'Lead Sales Director', 'Property Investment Consultant'][index]}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;

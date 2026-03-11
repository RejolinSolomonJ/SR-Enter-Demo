import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Grid, List } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import './Pages.css';
import './Properties.css';

const allProperties = [
    { id: 1, title: "Skyline Luxury Penthouse", location: "Downtown Metropolis", price: 2500000, beds: 4, baths: 3, area: 3200, type: "Penthouse", status: "For Sale", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 2, title: "Oceanview Villa", location: "Coastal Bay, CA", price: 4800000, beds: 5, baths: 4.5, area: 5400, type: "Villa", status: "For Sale", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 3, title: "Modern Suburban Family Home", location: "Pine Hills Estate", price: 850000, beds: 3, baths: 2, area: 2100, type: "House", status: "For Rent", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 4, title: "Urban Tech Loft", location: "Silicon Valley, CA", price: 1250000, beds: 2, baths: 2, area: 1500, type: "Apartment", status: "For Sale", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 5, title: "Lakeside Cozy Cabin", location: "Lake Tahoe", price: 650000, beds: 3, baths: 2, area: 1800, type: "House", status: "For Rent", image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 6, title: "High-Rise Studio", location: "Manhattan, NY", price: 950000, beds: 1, baths: 1, area: 800, type: "Apartment", status: "For Sale", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
];

const Properties = () => {
    const [filter, setFilter] = useState({ type: '', status: '', location: '' });

    const filteredProperties = allProperties.filter(p => {
        return (
            (filter.type === '' || p.type.toLowerCase() === filter.type.toLowerCase()) &&
            (filter.status === '' || p.status.toLowerCase() === filter.status.toLowerCase()) &&
            (filter.location === '' || p.location.toLowerCase().includes(filter.location.toLowerCase()))
        );
    });

    return (
        <div className="page-container">
            <div className="page-header bg-gradient-primary">
                <div className="container text-center text-white">
                    <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-white mb-2">Our Properties</motion.h1>
                    <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="page-subtitle">Find your next dream home or investment</motion.p>
                </div>
            </div>

            <div className="section bg-light">
                <div className="container">
                    {/* Filters */}
                    <div className="filters-container glass-card mb-4">
                        <div className="filter-group">
                            <label>Location</label>
                            <div className="input-with-icon">
                                <MapPin size={18} />
                                <input
                                    type="text"
                                    placeholder="Search location..."
                                    value={filter.location}
                                    onChange={(e) => setFilter({ ...filter, location: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="filter-group">
                            <label>Property Type</label>
                            <select value={filter.type} onChange={(e) => setFilter({ ...filter, type: e.target.value })}>
                                <option value="">All Types</option>
                                <option value="house">House</option>
                                <option value="apartment">Apartment</option>
                                <option value="villa">Villa</option>
                                <option value="penthouse">Penthouse</option>
                            </select>
                        </div>

                        <div className="filter-group">
                            <label>Status</label>
                            <select value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value })}>
                                <option value="">Any Status</option>
                                <option value="for sale">For Sale</option>
                                <option value="for rent">For Rent</option>
                            </select>
                        </div>

                        <button className="btn btn-primary" onClick={() => setFilter({ type: '', status: '', location: '' })}>
                            Clear Filters
                        </button>
                    </div>

                    <div className="results-info pb-2 mb-2 d-flex justify-between align-center border-bottom">
                        <span>Showing {filteredProperties.length} results</span>
                    </div>

                    {/* Properties Grid */}
                    <div className="properties-grid mt-4">
                        {filteredProperties.length > 0 ? (
                            filteredProperties.map((property, index) => (
                                <motion.div
                                    key={property.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                >
                                    <PropertyCard property={property} />
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-5">
                                <h3 className="text-muted">No properties found matching your criteria.</h3>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Properties;

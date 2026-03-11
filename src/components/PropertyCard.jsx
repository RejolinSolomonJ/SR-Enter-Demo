import { Link } from 'react-router-dom';
import { MapPin, BedDouble, Bath, Square } from 'lucide-react';
import './PropertyCard.css';

const PropertyCard = ({ property }) => {
    return (
        <div className="property-card glass-card">
            <div className="property-image-container">
                <img src={property.image} alt={property.title} className="property-image" />
                <div className="property-price">${property.price.toLocaleString()}</div>
                <div className="property-badge">{property.status}</div>
            </div>

            <div className="property-content">
                <h3 className="property-title">{property.title}</h3>

                <div className="property-location">
                    <MapPin size={16} className="location-icon" />
                    <span>{property.location}</span>
                </div>

                <div className="property-features">
                    <div className="feature">
                        <BedDouble size={18} className="feature-icon" />
                        <span>{property.beds} Beds</span>
                    </div>
                    <div className="feature">
                        <Bath size={18} className="feature-icon" />
                        <span>{property.baths} Baths</span>
                    </div>
                    <div className="feature">
                        <Square size={18} className="feature-icon" />
                        <span>{property.area} sqft</span>
                    </div>
                </div>

                <div className="property-footer">
                    <span className="property-type">{property.type}</span>
                    <Link to={`/properties/${property.id}`} className="btn btn-outline btn-sm">View Details</Link>
                </div>
            </div>
        </div>
    );
};

export default PropertyCard;

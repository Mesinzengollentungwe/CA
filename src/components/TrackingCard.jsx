import React from 'react';
import './TrackingCard.css';

const TrackingCard = ({ icon: Icon, title, description }) => {
    if (!Icon || typeof Icon === 'string') {
        console.error('Invalid icon provided to TrackingCard:', Icon);
        return null;
    }
    
    return (
        <div className="tracking-card">
            <div className="card-image">
                <div className="card-placeholder">
                    <Icon size={48} />
                </div>
            </div>
            <div className="card-icon">
                <Icon size={24} />
            </div>
            <h3 className="card-title">{title}</h3>
            <p className="card-description">{description}</p>
        </div>
    );
};

export default TrackingCard;
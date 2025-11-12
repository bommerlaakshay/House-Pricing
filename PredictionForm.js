import React, { useState } from 'react';
import axios from 'axios';
import './Form.css';

const locationList = [
    "Nizampet", "Hitech City", "Manikonda", "Alwal", "Kukatpally", "Gachibowli", "Tellapur", "Kokapet", 
    "Hyder Nagar", "Mehdipatnam", "Narsingi", "Khajaguda Nanakramguda Road", "Madhapur", "Puppalaguda", 
    "Begumpet", "Banjara Hills", "AS Rao Nagar", "Pragathi Nagar Kukatpally", "Miyapur", "Mallampet", 
    "Nanakramguda", "Attapur", "West Marredpally", "Kompally", "Sri Nagar Colony", "Hakimpet", "Pocharam", 
    "Nagole", "LB Nagar", "Meerpet", "Kachiguda", "Masab Tank", "Kondapur", "Saroornagar", "Uppal Kalan", 
    "Mallapur", "Rajendra Nagar", "Beeramguda", "Moosapet", "Bachupally", "Toli Chowki", "Lakdikapul",
    "Tarnaka", "Kistareddypet", "Hafeezpet", "Shaikpet", "Amberpet", "Kapra", "Trimalgherry", "Habsiguda", 
    "Sanath Nagar", "Darga Khaliz Khan", "Kothaguda", "Balanagar", "Jubilee Hills", "Raidurgam", 
    "Murad Nagar", "Chandanagar", "East Marredpally", "Aminpur", "Gajularamaram", "Serilingampally", 
    "Malkajgiri", "Mettuguda", "Venkat Nagar Colony", "Kondakal", "Gopanpally", "Somajiguda", 
    "Nallagandla Gachibowli", "Krishna Reddy Pet", "Bolarum", "Zamistanpur", "Madhura Nagar", 
    "Ghansi Bazaar", "Chintalakunta", "Chinthal Basthi", "Nallakunta", "Bowenpally", "Bandlaguda Jagir", 
    "Boduppal", "Neknampur", "Appa Junction Peerancheru", "Ambedkar Nagar", "Vanasthalipuram", 
    "Moula Ali", "Gandipet", "Nacharam", "Appa Junction", "Qutub Shahi Tombs", "Abids", "Dilsukh Nagar",
    "Quthbullapur", "Sainikpuri", "KTR Colony", "Bollaram", "Karmanghat", "Gajulramaram Kukatpally", 
    "Uppal", "Cherlapalli", "Himayat Nagar", "Rhoda Mistri Nagar", "Chintalmet", "Hitex Road", "ECIL",
    "Boiguda", "ECIL Main Road", "ECIL Cross Road", "Rajbhavan Road Somajiguda", "Ramachandra Puram", 
    "TellapurOsman Nagar Road", "Mansoorabad", "KRCR Colony Road", "Pragati Nagar", "Padmarao Nagar",
    "Paramount Colony Toli Chowki", "BK Guda Internal Road", "Muthangi", "Yapral", "Narayanguda", 
    "Kollur", "Bachupally Road", "Old Bowenpally", "Adibatla", "Methodist Colony", "Ameerpet",
    "ALIND Employees Colony", "Khizra Enclave", "Medchal", "Dammaiguda", "Suchitra", "Whitefields", 
    "Mayuri Nagar"
];

const amenitiesList = [
    'Resale', 'MaintenanceStaff', 'Gymnasium', 'ShoppingMall', 'Intercom', 
    'SportsFacility', 'ATM', 'School', 'PowerBackup', 'StaffQuarter', 
    'Cafeteria', 'WashingMachine', 'Gasconnection', 'AC', 'Wifi', 'BED', 
    'Microwave', 'GolfCourse', 'Wardrobe'
];

function PredictionForm() {
    const [formData, setFormData] = useState({
        area: '',
        location: '',
        amenities: []
    });
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleAmenityChange = (e) => {
        const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
        setFormData({...formData, amenities: selectedOptions});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/predict", formData);
            setResult(res.data);
            setError(null);
        } catch (err) {
            setError("Error making prediction. Please try again.");
            console.error(err);
        }
    };

    return (
        <div className="form-container">
            <h1>House Price Prediction - Hyderabad</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="area">Area (in sqft)</label>
                    <input 
                        id="area"
                        name="area" 
                        type="number" 
                        value={formData.area}
                        onChange={handleChange} 
                        required 
                        min="0"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="location">Location</label>
                    <select 
                        id="location"
                        name="location" 
                        value={formData.location}
                        onChange={handleChange} 
                        required
                    >
                        <option value="">Select Location</option>
                        {locationList.map(loc => (
                            <option key={loc} value={loc}>{loc}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="amenities">Amenities (Hold Ctrl/Cmd to select multiple)</label>
                    <select 
                        id="amenities"
                        multiple 
                        value={formData.amenities}
                        onChange={handleAmenityChange}
                        size="8"
                    >
                        {amenitiesList.map(amenity => (
                            <option key={amenity} value={amenity}>{amenity}</option>
                        ))}
                    </select>
                </div>

                <button type="submit">Predict Price</button>
            </form>

            {error && <div className="error">{error}</div>}
            
            {result && (
                <div className="result">
                    <h3>Estimated Price: ₹{result.predicted_price.toLocaleString()}</h3>
                    <p>Range: ₹{result.range_low.toLocaleString()} - ₹{result.range_high.toLocaleString()}</p>
                </div>
            )}
        </div>
    );
}

export default PredictionForm;

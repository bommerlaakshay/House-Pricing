
from flask import Flask, request, jsonify
import pickle
import numpy as np
from flask_cors import CORS
from sklearn.preprocessing import LabelEncoder

app = Flask(__name__)
CORS(app)

# Load model
with open("house_pricehyd.pkl", "rb") as f:
    model = pickle.load(f)

# Amenities and location list
amenities_list = ['Resale', 'MaintenanceStaff', 'Gymnasium',
                  'ShoppingMall', 'Intercom', 'SportsFacility', 'ATM', 'School',
                  'PowerBackup', 'StaffQuarter', 'Cafeteria', 'WashingMachine',
                  'Gasconnection', 'AC', 'Wifi', 'BED', 'Microwave', 'GolfCourse',
                  'Wardrobe']

location_list = [
    "Nizampet", "Hitech City", "Manikonda", "Alwal", "Kukatpally", "Gachibowli", "Tellapur", "Kokapet", "Hyder Nagar", "Mehdipatnam", "Narsingi", "Khajaguda Nanakramguda Road", "Madhapur", "Puppalaguda", 
    "Begumpet", "Banjara Hills", "AS Rao Nagar", "Pragathi Nagar Kukatpally", "Miyapur", "Mallampet", "Nanakramguda", "Attapur", "West Marredpally", "Kompally", "Sri Nagar Colony", "Hakimpet", "Pocharam", 
    "Nagole", "LB Nagar", "Meerpet", "Kachiguda", "Masab Tank", "Kondapur", "Saroornagar", "Uppal Kalan", "Mallapur", "Rajendra Nagar", "Beeramguda", "Moosapet", "Bachupally", "Toli Chowki", "Lakdikapul",
    "Tarnaka", "Kistareddypet", "Hafeezpet", "Shaikpet", "Amberpet", "Kapra", "Trimalgherry", "Habsiguda", "Sanath Nagar", "Darga Khaliz Khan", "Kothaguda", "Balanagar", "Jubilee Hills", "Raidurgam", 
    "Murad Nagar", "Chandanagar", "East Marredpally", "Aminpur", "Gajularamaram", "Serilingampally", "Malkajgiri", "Mettuguda", "Venkat Nagar Colony", "Kondakal", "Gopanpally", "Somajiguda", 
    "Nallagandla Gachibowli", "Krishna Reddy Pet", "Bolarum", "Zamistanpur", "Madhura Nagar", "Ghansi Bazaar", "Chintalakunta", "Chinthal Basthi", "Nallakunta", "Bowenpally", "Bandlaguda Jagir", 
    "Boduppal", "Neknampur", "Appa Junction Peerancheru", "Ambedkar Nagar", "Vanasthalipuram", "Moula Ali", "Gandipet", "Nacharam", "Appa Junction", "Qutub Shahi Tombs", "Abids", "Dilsukh Nagar",
    "Quthbullapur", "Sainikpuri", "KTR Colony", "Bollaram", "Karmanghat", "Gajulramaram Kukatpally", "Uppal", "Cherlapalli", "Himayat Nagar", "Rhoda Mistri Nagar", "Chintalmet", "Hitex Road", "ECIL",
    "Boiguda", "ECIL Main Road", "ECIL Cross Road", "Rajbhavan Road Somajiguda", "Ramachandra Puram", "TellapurOsman Nagar Road", "Mansoorabad", "KRCR Colony Road", "Pragati Nagar", "Padmarao Nagar",
    "Paramount Colony Toli Chowki", "BK Guda Internal Road", "Muthangi", "Yapral", "Narayanguda", "Kollur", "Bachupally Road", "Old Bowenpally", "Adibatla", "Methodist Colony", "Ameerpet",
    "ALIND Employees Colony", "Khizra Enclave", "Medchal", "Dammaiguda", "Suchitra", "Whitefields", "Mayuri Nagar",]

location_encoder = LabelEncoder()
location_encoder.fit(location_list)

def encode_amenities(selected_amenities):
    return [1 if amenity in selected_amenities else 0 for amenity in amenities_list]

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json
        location = data.get("location")
        area = float(data.get("area"))
        selected_amenities = data.get("amenities", [])

        location_encoded = int(location_encoder.transform([location])[0])
        encoded_amenities = encode_amenities(selected_amenities)

        features = [[location_encoded, area] + encoded_amenities]
        prediction = round(model.predict(features)[0])

        return jsonify({
            "predicted_price": prediction,
            "range_low": prediction,
            "range_high": prediction
        })
    except Exception as e:
        return jsonify({"error": str(e)})

if __name__ == "__main__":
    app.run(debug=True, port=5000)

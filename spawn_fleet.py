import requests
import time
import random

API_URL = "http://localhost:8000/enterprise/fleet/update"

# Initial positions near Chicago center (41.8781, -87.6298)
fleet = [
    {"vehicle_id": "TRUCK-001", "lat": 41.8781, "lon": -87.6298, "status": "active"},
    {"vehicle_id": "VAN-002", "lat": 41.8820, "lon": -87.6350, "status": "active"},
    {"vehicle_id": "BIKE-003", "lat": 41.8700, "lon": -87.6200, "status": "idle"},
    {"vehicle_id": "TRUCK-004", "lat": 41.8900, "lon": -87.6100, "status": "active"},
]

print("Starting Fleet Simulation... (Press Ctrl+C to stop)")
print(f"Target API: {API_URL}")

try:
    while True:
        for vehicle in fleet:
            # Move slightly randomly
            vehicle["lat"] += random.uniform(-0.001, 0.001)
            vehicle["lon"] += random.uniform(-0.001, 0.001)
            
            payload = {
                "vehicle_id": vehicle["vehicle_id"],
                "latitude": vehicle["lat"],
                "longitude": vehicle["lon"],
                "status": vehicle["status"]
            }
            
            try:
                res = requests.post(API_URL, json=payload)
                print(f"Updated {vehicle['vehicle_id']} -> [{vehicle['lat']:.4f}, {vehicle['lon']:.4f}]")
            except requests.exceptions.RequestException as e:
                print(f"Failed to update {vehicle['vehicle_id']}: {e}")
        
        print("Waiting 5 seconds for next update...")
        time.sleep(5)
except KeyboardInterrupt:
    print("\nFleet simulation stopped.")

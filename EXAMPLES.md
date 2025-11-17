# Telemetry Data Examples

This file contains example outputs from each of the telemetry tools.

## get_current_telemetry

```json
{
  "speed": 105.34,
  "rpm": 4523,
  "gear": 4,
  "maxRpm": 7000,
  "position": {
    "x": 45.2,
    "y": 0.0,
    "z": -23.1
  },
  "velocity": {
    "x": 28.5,
    "y": 0.0,
    "z": -14.2
  },
  "acceleration": {
    "x": 1.2,
    "y": -9.81,
    "z": 0.8
  },
  "timestamp": 1700242567890,
  "isConnected": true
}
```

## get_car_status

```json
{
  "engineRunning": true,
  "fuel": 45.5,
  "fuelCapacity": 60,
  "engineTemp": 92.3,
  "waterTemp": 93.8,
  "oilTemp": 98.7,
  "oilPressure": 4.7,
  "brakeTemp": [350, 340, 330, 320],
  "tirePressure": [2.2, 2.1, 2.3, 2.2],
  "tireTemp": [85, 82, 87, 84],
  "suspensionTravel": [0.15, 0.14, 0.16, 0.15],
  "damage": {
    "front": 0,
    "rear": 0,
    "left": 0,
    "right": 0,
    "center": 0
  }
}
```

### Array Order

For all wheel-based arrays:
- Index 0: Front Left
- Index 1: Front Right
- Index 2: Rear Left
- Index 3: Rear Right

## get_track_info

```json
{
  "trackName": "Rally Stage Finland",
  "trackLayout": "Stage 1 - Forest Sprint",
  "sessionType": "Practice",
  "sessionTime": 1200,
  "sessionTimeLeft": 600,
  "airTemp": 18,
  "trackTemp": 22,
  "weatherConditions": "Partly Cloudy",
  "grip": 0.95
}
```

## get_physics_data

```json
{
  "gForce": {
    "lateral": 1.2,
    "longitudinal": 0.8,
    "vertical": 1.3
  },
  "suspensionTravel": [0.15, 0.14, 0.16, 0.15],
  "tireSlip": [0.05, 0.04, 0.06, 0.05],
  "tireLoad": [2500, 2400, 2600, 2500],
  "rideHeight": [0.12, 0.13, 0.11, 0.12],
  "downforce": 1200,
  "drag": 0.32,
  "steerAngle": 12.5,
  "brakeBias": 0.52
}
```

## get_lap_info

```json
{
  "currentLap": 3,
  "totalLaps": 5,
  "currentLapTime": 125.432,
  "lastLapTime": 128.567,
  "bestLapTime": 126.234,
  "sector1Time": 42.123,
  "sector2Time": 45.678,
  "sector3Time": 40.476,
  "lapValid": true,
  "position": 2,
  "deltaToLeader": 2.345
}
```

## Units Reference

| Field | Unit |
|-------|------|
| Speed | km/h |
| RPM | revolutions per minute |
| Temperature | Celsius |
| Pressure (tire) | bar |
| Pressure (oil) | bar |
| Time | seconds |
| Distance | meters |
| Force (G-force) | g (gravity) |
| Force (load) | Newtons |
| Angle | degrees |
| Suspension/Ride Height | meters |
| Grip | 0.0 to 1.0 (percentage) |

## Notes

- **Simulated Data**: The current implementation provides simulated data that changes over time to demonstrate the telemetry system
- **Real Data**: When connected to Assetto Corsa Rally, these values will reflect actual game state
- **Connection Status**: `isConnected` field indicates whether the server is receiving data from the game
- **Array Indices**: All wheel-specific data follows FL, FR, RL, RR order (Front Left, Front Right, Rear Left, Rear Right)

# Assetto Corsa Rally MCP Server

An MCP (Model Context Protocol) server that provides real-time telemetry data from Assetto Corsa Rally, the new rally racing simulator available on Steam.

## Features

This MCP server exposes telemetry data through the following tools:

- **get_current_telemetry** - Real-time speed, RPM, gear, position, velocity, and acceleration data
- **get_car_status** - Engine status, fuel levels, temperatures, tire pressures, and damage information
- **get_track_info** - Track details, session information, weather conditions, and grip levels
- **get_physics_data** - G-forces, suspension travel, tire slip, aerodynamic data, and steering angle
- **get_lap_info** - Lap timing, sector times, position, and delta to leader

## Installation

```bash
npm install
npm run build
```

## Usage

### With Claude Desktop

Add the server to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "assetto-corsa-rally": {
      "command": "node",
      "args": ["/path/to/assetto-corsa-rally-mcp-server/build/index.js"]
    }
  }
}
```

### Standalone

```bash
npm start
```

### Development Mode

```bash
npm run dev
```

## Available Tools

### get_current_telemetry

Returns current telemetry snapshot including:
- Speed (km/h)
- RPM and max RPM
- Current gear
- 3D position coordinates
- Velocity vector
- Acceleration vector
- Connection status
- Timestamp

### get_car_status

Returns detailed car status:
- Engine running status
- Fuel level and capacity
- Engine, water, and oil temperatures
- Oil pressure
- Brake temperatures (per wheel)
- Tire pressures and temperatures (per wheel)
- Suspension travel (per wheel)
- Damage assessment (front, rear, left, right, center)

### get_track_info

Returns track and session information:
- Track name and layout
- Session type and timing
- Air and track temperatures
- Weather conditions
- Track grip level

### get_physics_data

Returns physics-related data:
- G-forces (lateral, longitudinal, vertical)
- Suspension travel per wheel
- Tire slip ratios
- Tire load per wheel
- Ride height per corner
- Downforce and drag
- Steering angle
- Brake bias

### get_lap_info

Returns lap timing information:
- Current and total laps
- Current, last, and best lap times
- Sector times (1, 2, 3)
- Lap validity
- Current position
- Delta to leader

## How It Works

The server reads telemetry data from Assetto Corsa Rally's shared memory interface. When the game is running, it continuously updates a shared memory region that this server can access.

### Current Implementation

Currently, the server runs in **simulated mode** with realistic sample data. This allows you to:
- Test MCP integration without the game running
- Develop applications that use the telemetry
- Understand the data structure and format

### Production Mode (Future)

For production use with the actual game, the server will need to:
1. Access Windows shared memory where AC Rally publishes telemetry
2. Parse the binary telemetry structure
3. Handle connection/disconnection from the game

This requires platform-specific implementations using Node.js FFI or native addons.

## Data Format

All telemetry data is returned as JSON. Example response:

```json
{
  "speed": 105.3,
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

## Requirements

- Node.js 18 or higher
- Assetto Corsa Rally (for production use)
- Windows OS (for production use with shared memory access)

## Development

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run in development mode with auto-reload
npm run watch

# Run the server
npm start
```

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Roadmap

- [x] Basic MCP server structure
- [x] Simulated telemetry data
- [x] All five telemetry tool endpoints
- [ ] Windows shared memory integration
- [ ] Real-time data from AC Rally
- [ ] Connection status monitoring
- [ ] Data recording and playback
- [ ] WebSocket support for external applications
- [ ] Configuration file support

## Support

For issues, questions, or contributions, please visit the GitHub repository.

# Example Claude Desktop Configuration

Add this configuration to your Claude Desktop config file to enable the Assetto Corsa Rally MCP server.

## Configuration File Location

### macOS
```
~/Library/Application Support/Claude/claude_desktop_config.json
```

### Windows
```
%APPDATA%\Claude\claude_desktop_config.json
```

### Linux
```
~/.config/Claude/claude_desktop_config.json
```

## Configuration

```json
{
  "mcpServers": {
    "assetto-corsa-rally": {
      "command": "node",
      "args": [
        "/absolute/path/to/assetto-corsa-rally-mcp-server/build/index.js"
      ]
    }
  }
}
```

Replace `/absolute/path/to/assetto-corsa-rally-mcp-server` with the actual path where you cloned this repository.

## Verifying Installation

1. Save the configuration file
2. Restart Claude Desktop
3. In a new conversation, try asking Claude to get telemetry data:
   - "Can you get the current telemetry from Assetto Corsa Rally?"
   - "Show me the car status"
   - "What's the lap information?"

Claude should now be able to use the MCP server tools to retrieve telemetry data.

## Example Usage with Claude

Once configured, you can ask Claude questions like:

- "Get the current telemetry data from Assetto Corsa Rally"
- "Show me the car's status including fuel and temperatures"
- "What are the current track conditions?"
- "Display the physics data including G-forces"
- "Show me my lap times and sector information"

Claude will use the appropriate MCP tools to fetch and display the telemetry data.

#!/usr/bin/env node

/**
 * Assetto Corsa Rally MCP Server
 * Provides telemetry data from Assetto Corsa Rally via MCP protocol
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";
import { TelemetryReader } from "./telemetry-reader.js";

// Initialize the telemetry reader
const telemetryReader = new TelemetryReader();

// Define available tools
const TOOLS: Tool[] = [
  {
    name: "get_current_telemetry",
    description: "Get current telemetry data from Assetto Corsa Rally including speed, RPM, gear, position, and more",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_car_status",
    description: "Get detailed car status including engine, transmission, tires, and damage information",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_track_info",
    description: "Get track and session information including track name, layout, session type, and weather",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_physics_data",
    description: "Get physics-related data including G-forces, suspension travel, tire slip, and aerodynamic data",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_lap_info",
    description: "Get lap timing information including current lap, lap times, sector times, and best lap",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];

// Create the MCP server
const server = new Server(
  {
    name: "assetto-corsa-rally-mcp-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Register tool list handler
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools: TOOLS };
});

// Register tool call handler
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name } = request.params;

  try {
    switch (name) {
      case "get_current_telemetry": {
        const telemetry = await telemetryReader.getCurrentTelemetry();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(telemetry, null, 2),
            },
          ],
        };
      }

      case "get_car_status": {
        const carStatus = await telemetryReader.getCarStatus();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(carStatus, null, 2),
            },
          ],
        };
      }

      case "get_track_info": {
        const trackInfo = await telemetryReader.getTrackInfo();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(trackInfo, null, 2),
            },
          ],
        };
      }

      case "get_physics_data": {
        const physicsData = await telemetryReader.getPhysicsData();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(physicsData, null, 2),
            },
          ],
        };
      }

      case "get_lap_info": {
        const lapInfo = await telemetryReader.getLapInfo();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(lapInfo, null, 2),
            },
          ],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return {
      content: [
        {
          type: "text",
          text: `Error: ${errorMessage}`,
        },
      ],
      isError: true,
    };
  }
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Assetto Corsa Rally MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});

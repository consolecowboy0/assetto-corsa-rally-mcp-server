# Contributing to Assetto Corsa Rally MCP Server

Thank you for your interest in contributing! This guide will help you get started.

## Development Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Build the project: `npm run build`
4. Run in development mode: `npm run dev`

## Project Structure

```
assetto-corsa-rally-mcp-server/
├── src/
│   ├── index.ts              # Main MCP server implementation
│   └── telemetry-reader.ts   # Telemetry data reader
├── build/                     # Compiled JavaScript (gitignored)
├── package.json              # NPM package configuration
├── tsconfig.json             # TypeScript configuration
├── README.md                 # Main documentation
├── CLAUDE_SETUP.md          # Claude Desktop setup guide
└── EXAMPLES.md              # Data format examples
```

## Current Implementation Status

### ✅ Completed
- MCP server framework
- Five telemetry tool endpoints
- TypeScript types for all telemetry data
- Simulated data for testing
- Documentation

### 🚧 In Progress
- Windows shared memory integration
- Real-time data from Assetto Corsa Rally

## How to Contribute

### Adding Shared Memory Support

The main area needing contribution is Windows shared memory integration. Here's what needs to be done:

1. **Research AC Rally's shared memory structure**
   - Find the shared memory map name (e.g., `Local\acpmf_rally` or similar)
   - Document the binary structure of the shared memory
   - Identify field offsets and data types

2. **Implement native memory reading**
   - Use `node-ffi-napi` or similar library to access Windows API
   - Create functions to open and read shared memory
   - Parse binary data into JavaScript objects

3. **Update TelemetryReader class**
   - Replace simulated data with real shared memory reads
   - Add connection detection
   - Handle edge cases (game not running, etc.)

### Example: Shared Memory Implementation

```typescript
import ffi from 'ffi-napi';
import ref from 'ref-napi';

// Define Windows API functions
const kernel32 = ffi.Library('kernel32', {
  'OpenFileMappingW': ['pointer', ['uint32', 'int32', 'string']],
  'MapViewOfFile': ['pointer', ['pointer', 'uint32', 'uint32', 'uint32', 'uint32']],
  'UnmapViewOfFile': ['int32', ['pointer']],
  'CloseHandle': ['int32', ['pointer']]
});

// Open shared memory
const handle = kernel32.OpenFileMappingW(
  0x0004, // FILE_MAP_READ
  0,
  'Local\\acpmf_rally'
);

// Map view of file
const pBuf = kernel32.MapViewOfFile(
  handle,
  0x0004, // FILE_MAP_READ
  0,
  0,
  0
);

// Read data from buffer
// ... parse binary structure ...
```

### Code Style

- Use TypeScript strict mode
- Follow existing naming conventions
- Add JSDoc comments for public methods
- Keep functions focused and single-purpose
- Write self-documenting code

### Testing

When adding new features:
1. Ensure TypeScript compiles without errors: `npm run build`
2. Test with simulated data first
3. Test with real game data (if available)
4. Update examples in EXAMPLES.md

### Documentation

When making changes:
- Update README.md if user-facing features change
- Update EXAMPLES.md if data formats change
- Add inline comments for complex logic
- Update this CONTRIBUTING.md if development process changes

## Useful Resources

### Assetto Corsa Shared Memory
- Original Assetto Corsa shared memory: [AC Documentation](https://www.assettocorsa.net/forum/index.php?threads/shared-memory-reference.3352/)
- Similar projects for reference:
  - [pyRfactor](https://github.com/westerndigitalcorporation/pyrfactor)
  - [iRacing SDK](https://github.com/kutu/pyirsdk)

### MCP Protocol
- [MCP Documentation](https://modelcontextprotocol.io/)
- [MCP Specification](https://spec.modelcontextprotocol.io/)
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)

### Node.js Native Bindings
- [node-ffi-napi](https://github.com/node-ffi-napi/node-ffi-napi)
- [ref-napi](https://github.com/node-ffi-napi/ref-napi)
- [ref-struct-napi](https://github.com/node-ffi-napi/ref-struct-napi)

## Questions or Issues?

Feel free to open an issue on GitHub if you have questions or run into problems.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

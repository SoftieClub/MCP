#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { AirwallexClient } from "./lib/airwallex-client.js";
import { loadConfig } from "./lib/config.js";
import { registerAllTools } from "./tools/index.js";

async function main() {
  const config = loadConfig();

  const server = new McpServer({
    name: "airwallex-mcp",
    version: "1.0.0",
  });

  const client = new AirwallexClient(config);
  registerAllTools(server, client);

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(`Airwallex MCP Server running (env: ${config.environment})`);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});

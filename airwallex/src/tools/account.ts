import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { AirwallexClient } from "../lib/airwallex-client.js";

export function registerAccountTools(server: McpServer, client: AirwallexClient) {
  server.tool(
    "get_account_info",
    "获取当前 Airwallex 账户信息",
    {},
    async () => {
      try {
        const data = await client.get("/api/v1/accounts/current");
        return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
      } catch (e) {
        return { isError: true, content: [{ type: "text" as const, text: String(e) }] };
      }
    }
  );
}

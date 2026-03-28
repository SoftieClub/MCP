import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AirwallexClient } from "../lib/airwallex-client.js";

export function registerGlobalAccountTools(server: McpServer, client: AirwallexClient) {
  server.tool(
    "list_global_accounts",
    "列出全球收款账户",
    {
      page_num: z.string().optional().describe("页码，从 0 开始"),
      page_size: z.string().optional().describe("每页条数，默认 20"),
    },
    async (args) => {
      try {
        const data = await client.get("/api/v1/global_accounts", {
          page_num: args.page_num,
          page_size: args.page_size,
        });
        return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
      } catch (e) {
        return { isError: true, content: [{ type: "text" as const, text: String(e) }] };
      }
    }
  );

  server.tool(
    "get_global_account",
    "获取全球收款账户详情",
    {
      id: z.string().describe("Global Account ID"),
    },
    async ({ id }) => {
      try {
        const data = await client.get(`/api/v1/global_accounts/${id}`);
        return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
      } catch (e) {
        return { isError: true, content: [{ type: "text" as const, text: String(e) }] };
      }
    }
  );
}

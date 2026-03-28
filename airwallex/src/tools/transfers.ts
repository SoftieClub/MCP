import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AirwallexClient } from "../lib/airwallex-client.js";

export function registerTransferTools(server: McpServer, client: AirwallexClient) {
  server.tool(
    "list_transfers",
    "列出付款/转账记录",
    {
      status: z.string().optional().describe("状态: CREATED, SUBMITTED, FAILED, CANCELLED, COMPLETED"),
      currency: z.string().optional().describe("币种"),
      from_date: z.string().optional().describe("开始日期 (ISO 8601)"),
      to_date: z.string().optional().describe("结束日期 (ISO 8601)"),
      page_num: z.string().optional().describe("页码，从 0 开始"),
      page_size: z.string().optional().describe("每页条数，默认 20"),
    },
    async (args) => {
      try {
        const data = await client.get("/api/v1/transfers", {
          status: args.status,
          currency: args.currency,
          from_created_at: args.from_date,
          to_created_at: args.to_date,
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
    "get_transfer",
    "获取单笔转账详情",
    {
      id: z.string().describe("Transfer ID"),
    },
    async ({ id }) => {
      try {
        const data = await client.get(`/api/v1/transfers/${id}`);
        return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
      } catch (e) {
        return { isError: true, content: [{ type: "text" as const, text: String(e) }] };
      }
    }
  );
}

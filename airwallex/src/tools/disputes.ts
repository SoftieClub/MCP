import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AirwallexClient } from "../lib/airwallex-client.js";

export function registerDisputeTools(server: McpServer, client: AirwallexClient) {
  server.tool(
    "list_disputes",
    "列出争议/拒付记录",
    {
      status: z.string().optional().describe("状态: DISPUTE_RECEIVED, DISPUTE_ACCEPTED, DISPUTE_CHALLENGED, DISPUTE_WON, DISPUTE_LOST"),
      from_date: z.string().optional().describe("开始日期 (ISO 8601)"),
      to_date: z.string().optional().describe("结束日期 (ISO 8601)"),
      page_num: z.string().optional().describe("页码，从 0 开始"),
      page_size: z.string().optional().describe("每页条数，默认 20"),
    },
    async (args) => {
      try {
        const data = await client.get("/api/v1/pa/payment_disputes", {
          status: args.status,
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
    "get_dispute",
    "获取争议详情",
    {
      id: z.string().describe("Dispute ID"),
    },
    async ({ id }) => {
      try {
        const data = await client.get(`/api/v1/pa/payment_disputes/${id}`);
        return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
      } catch (e) {
        return { isError: true, content: [{ type: "text" as const, text: String(e) }] };
      }
    }
  );
}

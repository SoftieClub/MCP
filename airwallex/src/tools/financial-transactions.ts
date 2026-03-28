import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AirwallexClient } from "../lib/airwallex-client.js";

export function registerFinancialTransactionTools(server: McpServer, client: AirwallexClient) {
  server.tool(
    "list_financial_transactions",
    "列出财务交易记录（入账、出账、转换等）",
    {
      currency: z.string().optional().describe("筛选币种"),
      transaction_type: z.string().optional().describe("交易类型，如 payment, payout, conversion, deposit"),
      from_date: z.string().optional().describe("开始日期 (ISO 8601)"),
      to_date: z.string().optional().describe("结束日期 (ISO 8601)"),
      page_num: z.string().optional().describe("页码，从 0 开始"),
      page_size: z.string().optional().describe("每页条数，默认 20"),
    },
    async (args) => {
      try {
        const data = await client.get("/api/v1/financial_transactions", {
          currency: args.currency,
          transaction_type: args.transaction_type,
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
}

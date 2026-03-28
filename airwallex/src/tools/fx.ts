import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AirwallexClient } from "../lib/airwallex-client.js";

export function registerFxTools(server: McpServer, client: AirwallexClient) {
  server.tool(
    "get_fx_rates",
    "获取当前外汇汇率",
    {
      source_currency: z.string().describe("源币种，如 USD"),
      target_currency: z.string().describe("目标币种，如 CNY"),
    },
    async (args) => {
      try {
        const data = await client.get("/api/v1/fx/rates/current", {
          source_currency: args.source_currency,
          target_currency: args.target_currency,
        });
        return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
      } catch (e) {
        return { isError: true, content: [{ type: "text" as const, text: String(e) }] };
      }
    }
  );

  server.tool(
    "create_fx_quote",
    "创建外汇报价（锁定汇率）",
    {
      source_currency: z.string().describe("源币种"),
      target_currency: z.string().describe("目标币种"),
      source_amount: z.number().optional().describe("源金额（与 target_amount 二选一）"),
      target_amount: z.number().optional().describe("目标金额（与 source_amount 二选一）"),
      validity: z.string().optional().describe("报价有效期: 1min, 15min, 30min, 1hr, 4hr, 8hr, 24hr"),
    },
    async (args) => {
      try {
        const body: Record<string, unknown> = {
          source_currency: args.source_currency,
          target_currency: args.target_currency,
        };
        if (args.source_amount !== undefined) body.source_amount = args.source_amount;
        if (args.target_amount !== undefined) body.target_amount = args.target_amount;
        if (args.validity) body.validity = args.validity;

        const data = await client.post("/api/v1/fx/quotes/create", body);
        return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
      } catch (e) {
        return { isError: true, content: [{ type: "text" as const, text: String(e) }] };
      }
    }
  );

  server.tool(
    "list_conversions",
    "列出货币转换记录",
    {
      from_date: z.string().optional().describe("开始日期 (ISO 8601)"),
      to_date: z.string().optional().describe("结束日期 (ISO 8601)"),
      page_num: z.string().optional().describe("页码，从 0 开始"),
      page_size: z.string().optional().describe("每页条数，默认 20"),
    },
    async (args) => {
      try {
        const data = await client.get("/api/v1/conversions", {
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
    "create_conversion",
    "执行货币转换",
    {
      quote_id: z.string().describe("FX Quote ID（先通过 create_fx_quote 获取）"),
    },
    async ({ quote_id }) => {
      try {
        const data = await client.post("/api/v1/conversions/create", { quote_id });
        return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
      } catch (e) {
        return { isError: true, content: [{ type: "text" as const, text: String(e) }] };
      }
    }
  );
}

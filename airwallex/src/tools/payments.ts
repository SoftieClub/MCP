import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AirwallexClient } from "../lib/airwallex-client.js";

export function registerPaymentTools(server: McpServer, client: AirwallexClient) {
  server.tool(
    "list_payment_intents",
    "列出收款意向（Payment Intents）",
    {
      status: z.string().optional().describe("状态筛选: INITIAL, REQUIRES_PAYMENT_METHOD, REQUIRES_CAPTURE, SUCCEEDED, CANCELLED"),
      currency: z.string().optional().describe("币种"),
      from_date: z.string().optional().describe("开始日期 (ISO 8601)"),
      to_date: z.string().optional().describe("结束日期 (ISO 8601)"),
      page_num: z.string().optional().describe("页码，从 0 开始"),
      page_size: z.string().optional().describe("每页条数，默认 20"),
    },
    async (args) => {
      try {
        const data = await client.get("/api/v1/pa/payment_intents", {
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
    "get_payment_intent",
    "获取单个收款意向详情",
    {
      id: z.string().describe("Payment Intent ID"),
    },
    async ({ id }) => {
      try {
        const data = await client.get(`/api/v1/pa/payment_intents/${id}`);
        return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
      } catch (e) {
        return { isError: true, content: [{ type: "text" as const, text: String(e) }] };
      }
    }
  );

  server.tool(
    "list_refunds",
    "列出退款记录",
    {
      payment_intent_id: z.string().optional().describe("关联的 Payment Intent ID"),
      from_date: z.string().optional().describe("开始日期 (ISO 8601)"),
      to_date: z.string().optional().describe("结束日期 (ISO 8601)"),
      page_num: z.string().optional().describe("页码，从 0 开始"),
      page_size: z.string().optional().describe("每页条数，默认 20"),
    },
    async (args) => {
      try {
        const data = await client.get("/api/v1/pa/refunds", {
          payment_intent_id: args.payment_intent_id,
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
    "create_refund",
    "创建退款",
    {
      payment_intent_id: z.string().describe("要退款的 Payment Intent ID"),
      amount: z.number().optional().describe("退款金额（不填则全额退款）"),
      reason: z.string().optional().describe("退款原因"),
    },
    async (args) => {
      try {
        const body: Record<string, unknown> = {
          payment_intent_id: args.payment_intent_id,
        };
        if (args.amount !== undefined) body.amount = args.amount;
        if (args.reason) body.reason = args.reason;

        const data = await client.post("/api/v1/pa/refunds/create", body);
        return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
      } catch (e) {
        return { isError: true, content: [{ type: "text" as const, text: String(e) }] };
      }
    }
  );
}

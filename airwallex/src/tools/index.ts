import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { AirwallexClient } from "../lib/airwallex-client.js";
import { registerAccountTools } from "./account.js";
import { registerBalanceTools } from "./balances.js";
import { registerBeneficiaryTools } from "./beneficiaries.js";
import { registerDisputeTools } from "./disputes.js";
import { registerFinancialTransactionTools } from "./financial-transactions.js";
import { registerFxTools } from "./fx.js";
import { registerGlobalAccountTools } from "./global-accounts.js";
import { registerInvoiceTools } from "./invoices.js";
import { registerPaymentTools } from "./payments.js";
import { registerSettlementTools } from "./settlements.js";
import { registerTransferTools } from "./transfers.js";

export function registerAllTools(server: McpServer, client: AirwallexClient) {
  registerAccountTools(server, client);
  registerBalanceTools(server, client);
  registerBeneficiaryTools(server, client);
  registerDisputeTools(server, client);
  registerFinancialTransactionTools(server, client);
  registerFxTools(server, client);
  registerGlobalAccountTools(server, client);
  registerInvoiceTools(server, client);
  registerPaymentTools(server, client);
  registerSettlementTools(server, client);
  registerTransferTools(server, client);
}

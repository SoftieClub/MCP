import { AirwallexConfig } from "./airwallex-client.js";

export function loadConfig(): AirwallexConfig {
  const args = process.argv.slice(2);
  let clientId: string | undefined;
  let apiKey: string | undefined;
  let environment: string | undefined;

  for (const arg of args) {
    if (arg.startsWith("--client-id=")) clientId = arg.split("=")[1];
    else if (arg.startsWith("--api-key=")) apiKey = arg.split("=")[1];
    else if (arg.startsWith("--environment=")) environment = arg.split("=")[1];
  }

  clientId = clientId || process.env.AIRWALLEX_CLIENT_ID;
  apiKey = apiKey || process.env.AIRWALLEX_API_KEY;
  environment = environment || process.env.AIRWALLEX_ENVIRONMENT || "production";

  if (!clientId) {
    throw new Error(
      "AIRWALLEX_CLIENT_ID not provided. Set env var or pass --client-id=..."
    );
  }
  if (!apiKey) {
    throw new Error(
      "AIRWALLEX_API_KEY not provided. Set env var or pass --api-key=..."
    );
  }
  if (environment !== "production" && environment !== "demo") {
    throw new Error(
      `Invalid environment "${environment}". Must be "production" or "demo".`
    );
  }

  return { clientId, apiKey, environment };
}

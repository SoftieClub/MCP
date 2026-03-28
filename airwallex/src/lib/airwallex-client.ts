/**
 * Airwallex REST API client with automatic token management.
 * Token is cached for 25 minutes (actual expiry is 30 min).
 */

const TOKEN_REFRESH_MS = 25 * 60 * 1000; // refresh 5 min before expiry

const BASE_URLS: Record<string, string> = {
  production: "https://api.airwallex.com",
  demo: "https://api-demo.airwallex.com",
};

export interface AirwallexConfig {
  clientId: string;
  apiKey: string;
  environment: "production" | "demo";
}

export class AirwallexClient {
  private config: AirwallexConfig;
  private baseUrl: string;
  private token: string | null = null;
  private tokenExpiresAt = 0;

  constructor(config: AirwallexConfig) {
    this.config = config;
    this.baseUrl = BASE_URLS[config.environment] ?? BASE_URLS.production;
  }

  private async authenticate(): Promise<string> {
    const now = Date.now();
    if (this.token && now < this.tokenExpiresAt) {
      return this.token;
    }

    const res = await fetch(`${this.baseUrl}/api/v1/authentication/login`, {
      method: "POST",
      headers: {
        "x-client-id": this.config.clientId,
        "x-api-key": this.config.apiKey,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Airwallex auth failed (${res.status}): ${text}`);
    }

    const data = (await res.json()) as { token: string; expires_at: string };
    this.token = data.token;
    this.tokenExpiresAt = now + TOKEN_REFRESH_MS;
    return this.token;
  }

  async request<T = unknown>(
    method: string,
    path: string,
    options?: { body?: unknown; params?: Record<string, string | undefined> }
  ): Promise<T> {
    const token = await this.authenticate();

    let url = `${this.baseUrl}${path}`;
    if (options?.params) {
      const searchParams = new URLSearchParams();
      for (const [k, v] of Object.entries(options.params)) {
        if (v !== undefined) searchParams.set(k, v);
      }
      const qs = searchParams.toString();
      if (qs) url += `?${qs}`;
    }

    const res = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: options?.body ? JSON.stringify(options.body) : undefined,
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Airwallex API error (${res.status} ${method} ${path}): ${text}`);
    }

    return res.json() as Promise<T>;
  }

  async get<T = unknown>(path: string, params?: Record<string, string | undefined>): Promise<T> {
    return this.request<T>("GET", path, { params });
  }

  async post<T = unknown>(path: string, body?: unknown): Promise<T> {
    return this.request<T>("POST", path, { body });
  }
}

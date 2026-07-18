declare module "cloudflare:workers" {
  export const env: {
    DB: D1Database;
    [key: string]: unknown;
  };
}

interface Fetcher {
  fetch: typeof fetch;
}

interface D1Database {
  prepare: (...args: unknown[]) => unknown;
}

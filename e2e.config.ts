import { web } from "@e2e-dev/web";
import type { E2EConfig } from "e2e";

export default {
  targets: [
    {
      engine: web(),
      app: {
        url: process.env.APP_URL ?? "http://localhost:3000",
        // Or let the runner start the dev server:
        // command: { executable: 'pnpm', args: ['run', 'dev'] },
      },
    },
  ],
  workers: 1,
} satisfies E2EConfig;

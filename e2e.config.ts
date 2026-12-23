import { web } from "@e2e-dev/web";
import type { E2EConfig } from "e2e";

export default {
  targets: [
    {
      engine: web(),
      app: {
        url: process.env.APP_URL ?? "http://localhost:3000",
        // The runner starts the site itself. A site already running at the address is used as it is (not in CI).
        command: {
          executable: "pnpm",
          args: ["run", "dev"],
          reuseExisting: true,
          log: ".e2e/logs/app.log",
        },
      },
    },
  ],
  workers: 1,
} satisfies E2EConfig;

import { web } from "@e2e-dev/web";
import type { E2EConfig } from "e2e";

export default {
  targets: [
    {
      engine: web({
        // Tests start as returning visitors, so the intro cover is not in their way. The intro tests add "?intro-test".
        initScripts: [
          'if (!location.search.includes("intro-test")) try { localStorage.setItem("intro", "seen") } catch {}',
        ],
      }),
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

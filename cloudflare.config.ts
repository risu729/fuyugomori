import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "fuyugomori",
    entrypoint,
    compatibilityDate: "2026-12-01",
    // ABEMA serves Japan only. Fetch handlers run in the Cloudflare data center
    // closest to AWS Tokyo, which ABEMA's region check sees as JP (README.md).
    placement: {
      region: "aws:ap-northeast-1",
    },
    exports: {
      Session: exports.durableObject({ storage: "sqlite" }),
    },
    env: {
      SESSION: bindings.durableObject({ worker: "fuyugomori", exportName: "Session" }),
    },
    // Always set this: without a route or domain in this file, cf turns workers.dev
    // on by default. risu729/infra manages the hostname.
    workersDev: false,
    previewUrls: false,
    observability: {
      enabled: true,
      headSamplingRate: 1,
    },
  },
});

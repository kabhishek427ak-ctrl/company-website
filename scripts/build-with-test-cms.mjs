import { spawn } from "node:child_process";

const cms = spawn(process.execPath, ["scripts/test-cms.mjs"], {
  stdio: "inherit",
});

let cmsReady = false;
for (let attempt = 0; attempt < 50; attempt += 1) {
  try {
    const response = await fetch("http://127.0.0.1:1337/health");
    if (response.ok) {
      cmsReady = true;
      break;
    }
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
}

if (!cmsReady) {
  cms.kill();
  throw new Error("Seeded CMS did not start in time.");
}

try {
  const build = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "build"],
    {
      stdio: "inherit",
      env: {
        ...process.env,
        STRAPI_URL: "http://127.0.0.1:1337",
        NEXT_SITE_URL: process.env.NEXT_SITE_URL ?? "http://localhost:3000",
      },
    },
  );

  const exitCode = await new Promise((resolve, reject) => {
    build.once("error", reject);
    build.once("exit", (code, signal) => {
      if (signal) reject(new Error(`Next.js build stopped by ${signal}.`));
      else resolve(code ?? 1);
    });
  });

  process.exitCode = exitCode;
} finally {
  cms.kill();
}

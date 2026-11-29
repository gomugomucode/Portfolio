import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { routes } from "./routes.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const HOST = "anupambaral.com.np";
const SITE_URL = `https://${HOST}`;
const KEY = "dd5253b83c10d67766140fe45c8f4829";
const KEY_FILE = path.join(projectRoot, "public", `${KEY}.txt`);

const submitIndexNow = async () => {
  if (!fs.existsSync(KEY_FILE)) {
    console.error(`[IndexNow] Key file not found: ${KEY_FILE}`);
    process.exit(1);
  }

  const keyContent = fs.readFileSync(KEY_FILE, "utf8").trim();
  if (keyContent !== KEY) {
    console.error("[IndexNow] Key file contents do not match expected key.");
    process.exit(1);
  }

  const urlList = routes
    .filter((route) => route.includeInSitemap)
    .map((route) => (route.url === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.url}`));

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: `${SITE_URL}/${KEY}.txt`,
    urlList,
  };

  console.log(`[IndexNow] Submitting ${urlList.length} URLs for ${HOST}...`);

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(payload),
  });

  const bodyText = await response.text();
  if (!response.ok) {
    console.error(`[IndexNow] Submission failed: HTTP ${response.status} ${response.statusText}`);
    if (bodyText) console.error(bodyText);
    process.exit(1);
  }

  console.log(`[IndexNow] Submitted ${urlList.length} URLs (HTTP ${response.status}).`);
};

submitIndexNow().catch((err) => {
  console.error("[IndexNow] Error:", err);
  process.exit(1);
});

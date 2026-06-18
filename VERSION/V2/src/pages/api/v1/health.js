import { json } from "../../../lib/store.js";

export const prerender = false;
export async function GET() {
  return json({
    status: "ok",
    version: "v2",
    service: "guruji-api",
    timestamp: new Date().toISOString(),
  });
}

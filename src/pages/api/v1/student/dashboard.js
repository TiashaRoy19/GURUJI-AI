import { readStore, json } from "../../../../lib/store.js";

export const prerender = false;
export async function GET() {
  const store = await readStore();
  return json({ student: store.student, notifications: store.notifications });
}

import { updateStore, json } from "../../../../lib/store.js";

export const prerender = false;
export async function POST({ request }) {
  const body = await request.json();
  if (!Number.isInteger(body.present) || body.present < 0 || body.present > 58)
    return json({ message: "Present count must be between 0 and 58" }, 400);
  const attendance = await updateStore((store) => {
    store.attendance = {
      courseOfferingId: "cse-dsa-3a",
      present: body.present,
      total: 58,
      savedAt: new Date().toISOString(),
    };
    return store.attendance;
  });
  return json(attendance, 201);
}

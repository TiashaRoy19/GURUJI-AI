import { updateStore, json } from "../../../../../lib/store.js";

export const prerender = false;
export async function PATCH({ params, request }) {
  const body = await request.json();
  const task = await updateStore((store) => {
    const found = store.student.tasks.find((item) => item.id === params.id);
    if (!found) return null;
    found.completed = Boolean(body.completed);
    return found;
  });
  return task ? json(task) : json({ message: "Task not found" }, 404);
}

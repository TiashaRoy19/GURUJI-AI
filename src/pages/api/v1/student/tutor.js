import { updateStore, json } from "../../../../lib/store.js";

export const prerender = false;
export async function POST({ request }) {
  const { content } = await request.json();
  if (!content?.trim()) return json({ message: "Message is required" }, 400);
  const lower = content.toLowerCase();
  const response = lower.includes("tree")
    ? "A binary tree stores each node with at most two children. Start with inorder, preorder, and postorder traversal—would you like a small example?"
    : lower.includes("attendance")
      ? "Your overall attendance is healthy, but Computer Networks is at 76%. Attending the next two sessions should move it above 80%."
      : `Let’s work through “${content.trim()}” together. First, tell me what part feels unclear and I’ll break it into smaller steps.`;
  const message = await updateStore((store) => {
    store.tutorMessages.push({
      id: crypto.randomUUID(),
      role: "user",
      content: content.trim(),
    });
    const reply = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: response,
    };
    store.tutorMessages.push(reply);
    return reply;
  });
  return json(message, 201);
}

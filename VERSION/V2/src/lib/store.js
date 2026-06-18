import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "v2-store.json");

const seed = {
  student: {
    id: "stu_aarav",
    name: "Aarav Mehta",
    academicDna: 84,
    tasks: [
      {
        id: "task_trees",
        title: "Revise binary trees",
        duration: 30,
        completed: false,
      },
      {
        id: "task_dbms",
        title: "Complete DBMS assignment",
        duration: 45,
        completed: false,
      },
      {
        id: "task_squad",
        title: "Check squad progress",
        duration: 10,
        completed: true,
      },
    ],
  },
  attendance: {
    courseOfferingId: "cse-dsa-3a",
    present: 54,
    total: 58,
    savedAt: null,
  },
  notifications: [
    {
      id: "n1",
      title: "Quiz tomorrow",
      body: "Data Structures quiz starts at 10:00 AM.",
      read: false,
    },
    {
      id: "n2",
      title: "Assignment due",
      body: "DBMS assignment is due Friday.",
      read: false,
    },
    {
      id: "n3",
      title: "Placement drive",
      body: "TCS registrations close this week.",
      read: false,
    },
  ],
  tutorMessages: [
    {
      id: "m1",
      role: "assistant",
      content:
        "Namaste Aarav! Ask me about your courses or today’s study plan.",
    },
  ],
};

async function ensureStore() {
  await mkdir(dataDir, { recursive: true });
  try {
    await readFile(dataFile, "utf8");
  } catch {
    await writeFile(dataFile, JSON.stringify(seed, null, 2));
  }
}

export async function readStore() {
  await ensureStore();
  return JSON.parse(await readFile(dataFile, "utf8"));
}

export async function updateStore(mutator) {
  const data = await readStore();
  const result = await mutator(data);
  await writeFile(dataFile, JSON.stringify(data, null, 2));
  return result ?? data;
}

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

import db from "#db/client";
import { createFolder } from "./queries/folders.js";
import { createFile } from "./queries/files.js";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  const document = await createFolder({
    name: "Documents",
  });

  await createFile({
    name: "html",
    size: 530,
    folder_id: document.id,
  });

  await createFile({
    name: "javascript",
    size: 600,
    folder_id: document.id,
  });

  await createFile({
    name: "css",
    size: 250,
    folder_id: document.id,
  });

  await createFile({
    name: "node",
    size: 7000,
    folder_id: document.id,
  });

  await createFile({
    name: "express",
    size: 1200,
    folder_id: document.id,
  });

  const test = await createFolder({
    name: "Test",
  });

  await createFile({
    name: "database",
    size: 8000,
    folder_id: test.id,
  });

  await createFile({
    name: "npm start",
    size: 620,
    folder_id: test.id,
  });

  await createFile({
    name: "mainframe",
    size: 900,
    folder_id: test.id,
  });

  await createFile({
    name: "wsl",
    size: 3200,
    folder_id: test.id,
  });

  await createFile({
    name: "dom",
    size: 500,
    folder_id: test.id,
  });

  const exams = await createFolder({
    name: "Exams",
  });

  await createFile({
    name: "functions",
    size: 700,
    folder_id: exams.id,
  });

  await createFile({
    name: "flexbox",
    size: 300,
    folder_id: exams.id,
  });

  await createFile({
    name: "CRUD",
    size: 6100,
    folder_id: exams.id,
  });

  await createFile({
    name: "routes",
    size: 200,
    folder_id: exams.id,
  });

  await createFile({
    name: "client",
    size: 540,
    folder_id: exams.id,
  });
}

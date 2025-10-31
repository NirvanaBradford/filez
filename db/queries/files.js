import db from "#db/client";

// === Create File ====
export async function createFile({ name, size, folder_id }) {
  const sql = `
    INSERT INTO files (name, size, folder_id)
    VALUES ($1, $2, $3)
    RETURNING *;
    `;
  const { rows } = await db.query(sql, [name, size, folder_id]);
  return rows[0];
}

export async function getFiles() {
  try {
    const sql = `
     SELECT files.*, folders.name AS folder_name
      FROM files
      JOIN folders ON files.folder_id = folders.id
      ORDER BY files.id;
    `;

    const { rows: files } = await db.query(sql);
    return files;
  } catch (error) {
    console.error("coulde't fetch getFiles", error);
    throw error;
  }
}

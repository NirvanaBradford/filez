import db from "#db/client";

// === Create Folder ===
export async function createFolder({ name }) {
  const sql = `
    INSERT INTO folders (name)
    VALUES ($1)
    RETURNING *;
    `;
  const { rows } = await db.query(sql, [name]);
  return rows[0];
}

export async function getFolders() {
  try {
    const sql = `
  SELECT * FROM folders ORDER BY id;
  `;

    const { rows: folders } = await db.query(sql);
    return folders;
  } catch (error) {
    console.error("couldn't fetch getFolders", error);
    throw error;
  }
}

export async function getFolder(id) {
  try {
    const sql = `
    SELECT *, (
SELECT json_agg(files)
FROM files
WHERE files.folder_id = folders.id
) AS files
FROM folders
WHERE folders.id = $1
    `;

    const {
      rows: [folders],
    } = await db.query(sql, [id]);
    return folders;
  } catch (error) {
    console.error("Error fetching folder", error);
    throw error;
  }
}

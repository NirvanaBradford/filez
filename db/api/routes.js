import express from "express";
import { getFolders, getFolder } from "#db/queries/folders";
import { getFiles, createFile } from "#db/queries/files";

const router = express.Router();
export default router;

// === GET /files ===

router.get("/files", async (req, res) => {
  try {
    const files = await getFiles();
    res.json(files);
  } catch (error) {
    console.error("Error fetching files:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// === GET /folders ===

router.get("/folders", async (req, res) => {
  try {
    const folders = await getFolders();
    res.json(folders);
  } catch (error) {
    console.error("Error fetching folders:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// === GET /folders/:id

router.get("/folders/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const folderId = await getFolder(id);
    if (!folderId) {
      return res.status(404).json({ error: "folder not found" });
    }

    res.json(folderId);
  } catch (error) {
    console.error("Error fetching folder:", error);
    throw error;
  }
});

// === POST /:id/files

router.post("/folders/:id/files", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res
        .status(404)
        .json({ error: "Folder Id must be a positive integer" });
    }

    // check if folder exists
    const folder = await getFolder(id);
    if (!folder) {
      return res.status(404).json({ error: "folder not found" });
    }

    const { name, size } = req.body || {};

    // check if req body is provided
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: "request body is required" });
    }

    // validate required fields
    if (!name || !size) {
      return res.status(400).json({
        error: "missing required fields: 'name' and 'size' are required",
      });
    }

    // create a new file
    const newFile = await createFile({
      name,
      size,
      folder_id: id,
    });

    res.status(201).json(newFile);
  } catch (error) {
    console.error("error creating file", error);
    throw error;
  }
});

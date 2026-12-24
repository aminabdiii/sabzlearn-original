const { randomUUID } = require("node:crypto");
const { writeFile, unlink } = require("node:fs/promises");
const path = require("node:path");
const multer = require("multer");

const mediaDirectory = path.join(__dirname, "..", "public", "courses", "covers");
const extensions = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "video/mp4": ".mp4",
  "video/webm": ".webm",
  "video/mpeg": ".mpeg",
};

const editCover = multer({ limits: { fileSize: 30 * 1024 * 1024 } }).single("cover");
const editVideo = multer({ limits: { fileSize: 50 * 1024 * 1024 } }).single("video");

async function removeEditFile(filename) {
  // Original uploads can share a filename. Only remove files created by this edit flow.
  if (!/^edit-[\da-f-]{36}\.(jpg|png|webp|mp4|webm|mpeg)$/.test(filename)) return;
  await unlink(path.join(mediaDirectory, filename)).catch(error => {
    if (error.code !== "ENOENT") console.error(error);
  });
}

async function updateWithMedia(model, id, fields, mediaField, file) {
  if (!file) return model.findByIdAndUpdate(id, fields, { new: true, runValidators: true });

  const filename = `edit-${randomUUID()}${extensions[file.mimetype]}`;
  try {
    await writeFile(path.join(mediaDirectory, filename), file.buffer);
  } catch (error) {
    await removeEditFile(filename);
    throw error;
  }

  let previous;
  try {
    previous = await model.findByIdAndUpdate(
      id,
      { ...fields, [mediaField]: filename },
      { runValidators: true }
    );
  } catch (error) {
    // A failed connection can leave the outcome of the update unknown.
    if (error.name === "ValidationError" || error.code === 11000) await removeEditFile(filename);
    throw error;
  }

  if (!previous) {
    await removeEditFile(filename);
    return null;
  }
  await removeEditFile(previous[mediaField]);
  return model.findById(id);
}

module.exports = { editCover, editVideo, updateWithMedia };

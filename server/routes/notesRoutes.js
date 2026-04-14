import express from "express";
import {
  getNotes,
  getNote,
  create,
  update,
  remove
} from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getNotes);
router.get("/:id", getNote);
router.post("/", create);
router.put("/:id", update);
router.delete("/:id", remove);

export default router;
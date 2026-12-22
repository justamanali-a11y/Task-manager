import { Router } from "express";
import {
  getTasks,
  getTask,
  createTask,
  updateTask,
  removeTask
} from "../controllers/taskController.js";

const router = Router();

router.get("/", getTasks);
router.get("/:id", getTask);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", removeTask);

export default router;

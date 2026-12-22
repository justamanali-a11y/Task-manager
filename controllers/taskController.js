
import * as Task from "../models/taskModel.js";

const validStatuses = ["Pending", "In Progress", "Completed"];
const validPriorities = ["Low", "Medium", "High"];

// Get all tasks
export async function getTasks(req, res, next) {
  try {
    const tasks = await Task.getAllTasks({
      status: req.query.status,
      search: req.query.search
    });

    res.json({
      count: tasks.length,
      tasks
    });
  } catch (error) {
    next(error);
  }
}

// Get single task
export async function getTask(req, res, next) {
  try {
    const task = await Task.getTaskById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
}

// Create task
export async function createTask(req, res, next) {
  try {
    const {
      title,
      description,
      assigned_to,
      status,
      priority
    } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Title is required"
      });
    }

    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        message: `Status must be one of: ${validStatuses.join(", ")}`
      });
    }

    if (priority && !validPriorities.includes(priority)) {
      return res.status(400).json({
        message: `Priority must be one of: ${validPriorities.join(", ")}`
      });
    }

    const task = await Task.createTask({
      title: title.trim(),
      description,
      assigned_to:
        typeof assigned_to === "string" && assigned_to.trim()
          ? assigned_to.trim()
          : null,
      status,
      priority
    });

    res.status(201).json({
      message: "Task created successfully",
      task
    });
  } catch (error) {
    next(error);
  }
}

// Update task
export async function updateTask(req, res, next) {
  try {
    const { title, status, priority, assigned_to } = req.body;

    if (title !== undefined && !String(title).trim()) {
      return res.status(400).json({
        message: "Title cannot be empty"
      });
    }

    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        message: `Status must be one of: ${validStatuses.join(", ")}`
      });
    }

    if (priority && !validPriorities.includes(priority)) {
      return res.status(400).json({
        message: `Priority must be one of: ${validPriorities.join(", ")}`
      });
    }

    const updateData = {
      ...req.body,
      title: title === undefined ? undefined : title.trim()
    };

    if ("assigned_to" in req.body) {
      updateData.assigned_to =
        typeof assigned_to === "string" && assigned_to.trim()
          ? assigned_to.trim()
          : null;
    }

    const task = await Task.updateTask(req.params.id, updateData);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.json({
      message: "Task updated successfully",
      task
    });
  } catch (error) {
    next(error);
  }
}

// Delete task
export async function removeTask(req, res, next) {
  try {
    const deleted = await Task.deleteTask(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.json({
      message: "Task deleted successfully"
    });
  } catch (error) {
    next(error);
  }
}

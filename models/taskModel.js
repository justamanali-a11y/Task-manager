
import pool from "../config/db.js";

// Get all tasks
export async function getAllTasks({ status, search } = {}) {
  let sql = "SELECT * FROM tasks WHERE 1=1";
  const values = [];

  if (status) {
    sql += " AND status = ?";
    values.push(status);
  }

  if (search) {
    sql += ` AND (
      title LIKE ?
      OR description LIKE ?
      OR assigned_to LIKE ?
    )`;

    values.push(
      `%${search}%`,
      `%${search}%`,
      `%${search}%`
    );
  }

  sql += " ORDER BY created_at DESC";

  const [rows] = await pool.execute(sql, values);
  return rows;
}

// Get single task
export async function getTaskById(id) {
  const [rows] = await pool.execute(
    "SELECT * FROM tasks WHERE id = ?",
    [id]
  );

  return rows[0];
}

// Create task
export async function createTask(task) {
  const {
    title,
    description = null,
    assigned_to = null,
    status = "Pending",
    priority = "Medium"
  } = task;

  const [result] = await pool.execute(
    `INSERT INTO tasks
    (title, description, assigned_to, status, priority)
    VALUES (?, ?, ?, ?, ?)`,
    [title, description, assigned_to, status, priority]
  );

  return getTaskById(result.insertId);
}

// Update task
export async function updateTask(id, task) {
  const existingTask = await getTaskById(id);

  if (!existingTask) {
    return null;
  }

  const {
    title,
    description,
    assigned_to,
    status,
    priority
  } = task;

  const hasAssignedTo = Object.prototype.hasOwnProperty.call(
    task,
    "assigned_to"
  );

  await pool.execute(
    `UPDATE tasks
     SET title = COALESCE(?, title),
         description = COALESCE(?, description),
         assigned_to = CASE
           WHEN ? = 1 THEN ?
           ELSE assigned_to
         END,
         status = COALESCE(?, status),
         priority = COALESCE(?, priority)
     WHERE id = ?`,
    [
      title ?? null,
      description ?? null,
      hasAssignedTo ? 1 : 0,
      assigned_to ?? null,
      status ?? null,
      priority ?? null,
      id
    ]
  );

  return getTaskById(id);
}

// Delete task
export async function deleteTask(id) {
  const [result] = await pool.execute(
    "DELETE FROM tasks WHERE id = ?",
    [id]
  );

  return result.affectedRows > 0;
}

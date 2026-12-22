
import { Pencil, Trash2, UserRound, Hash } from "lucide-react";

function TaskCard({ task, onEdit, onDelete }) {
  const taskId = `TASK-${String(task.id).padStart(3, "0")}`;

  return (
    <article className="task-card">
      <div className="task-info">

        {/* Task ID */}
        <div className="task-id">
          <Hash size={14} />
          <span>{taskId}</span>
        </div>

        {/* Task Title */}
        <h3>{task.title}</h3>

        {/* Work Description */}
        <p>{task.description || "No description provided."}</p>

        {/* Assigned Person */}
        <div className="assigned-person">
          <UserRound size={16} />
          <span>
            Assigned to: <strong>{task.assigned_to || "Unassigned"}</strong>
          </span>
        </div>

        {/* Status and Priority */}
        <div className="task-meta">
          <span
            className={`status ${(task.status || "Pending")
              .toLowerCase()
              .replace(" ", "-")}`}
          >
            {task.status || "Pending"}
          </span>

          <span className="priority">
            {task.priority || "Medium"} Priority
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="task-actions">
        <button onClick={() => onEdit(task)} title="Edit">
          <Pencil size={17} />
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
          title="Delete"
        >
          <Trash2 size={17} />
        </button>
      </div>
    </article>
  );
}

export default TaskCard;

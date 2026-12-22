
function TaskForm({
  form,
  setForm,
  editingId,
  onSubmit,
  onCancel,
}) {
  return (
    <div className="modal-overlay">
      <form className="task-form" onSubmit={onSubmit}>
        <h2>
          {editingId ? "Edit Task" : "Create New Task"}
        </h2>

        <label>Task Title</label>
        <input
          required
          placeholder="Enter task title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <label>Description</label>
        <textarea
          placeholder="Enter description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <label>Assigned To</label>
        <input
          type="text"
          placeholder="Enter person's name"
          value={form.assigned_to || ""}
          onChange={(e) =>
            setForm({ ...form, assigned_to: e.target.value })
          }
        />

        <label>Status</label>
        <select
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <label>Priority</label>
        <select
          value={form.priority}
          onChange={(e) =>
            setForm({ ...form, priority: e.target.value })
          }
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <div className="form-actions">
          <button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button type="submit" className="primary-btn">
            {editingId ? "Update Task" : "Create Task"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default TaskForm;

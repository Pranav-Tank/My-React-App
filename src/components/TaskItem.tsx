type TaskItemProps = {
  task: {
    id: number;
    text: string;
    completed: boolean;
  };
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  isDeleting: boolean;
};

function TaskItem({
  task,
  onDelete,
  onToggle,
  isDeleting,
}: TaskItemProps) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      {/* Left side: Checkbox + Text */}
      <div className="form-check d-flex align-items-center gap-2">
        <input
          className="form-check-input"
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        <label
          className={`form-check-label ${task.completed
              ? "text-muted text-decoration-line-through"
              : "fw-medium"
            }`}
        >
          {task.text}
        </label>
      </div>

      {/* Right side: Delete */}
      <button
        className="btn btn-sm btn-outline-danger"
        onClick={() => onDelete(task.id)}
        disabled={isDeleting}
      >
        {isDeleting ? (
          <>
            <span
              className="spinner-border spinner-border-sm me-1"
              role="status"
            />
            Deleting
          </>
        ) : (
          "Delete"
        )}
      </button>
    </li>
  );
}

export default TaskItem;

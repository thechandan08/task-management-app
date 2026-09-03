function TaskItem({ task, onDelete, onToggle }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div onClick={() => onToggle(task.id)} className="task-content">
        <span className={`priority-badge ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
        <span className="task-text">{task.text}</span>
        <span className="category-tag">{task.category}</span>
      </div>
      <button onClick={() => onDelete(task.id)} className="delete-btn">
        Delete
      </button>
    </li>
  );
}

export default TaskItem;
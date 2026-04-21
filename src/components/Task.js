import React from 'react';

const Task = ({ task, onDragStart, onDragEnd }) => {
  // Helper to get CSS class based on status
  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'done':
        return 'badge-done';
      case 'in-progress':
        return 'badge-progress';
      case 'not-started':
        return 'badge-not-started';
      default:
        return '';
    }
  };

  // Helper to get display text based on status
  const getStatusText = (status) => {
    switch(status) {
      case 'done':
        return 'Done';
      case 'in-progress':
        return 'In Progress';
      case 'not-started':
        return 'Not Started';
      default:
        return status;
    }
  };

  return (
    // Draggable task element
    <div
      className="task"
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragEnd={onDragEnd}
      data-task-id={task.id}
    >
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`status-badge ${getStatusBadgeClass(task.status)}`}>
          {getStatusText(task.status)}
        </span>
      </div>
      <p className="task-description">{task.description}</p>
    </div>
  );
};

export default Task;

import React from 'react';
import Task from './Task';

const TaskColumn = ({ title, status, color, tasks, onDragOver, onDrop, onDragStart, onDragEnd }) => {
  return (
    <div
      className="task-column"
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, status)}
      style={{ borderTopColor: color }}
    >
      <div className="column-header" style={{ backgroundColor: color }}>
        <h2>{title}</h2>
        <span className="task-count">{tasks.length}</span>
      </div>
      <div className="tasks-container">
        {tasks.map(task => (
          <Task
            key={task.id}
            task={task}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskColumn;

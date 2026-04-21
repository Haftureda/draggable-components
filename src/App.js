import React, { useState } from 'react';
import './App.css';
import TaskColumn from './components/TaskColumn';
import DraggableButton from './components/DraggableButton';

const App = () => {
  /*
  This is simple task list for demo. But if we want the tasks to persist according to the
  movement between statuses and to persists across devices, requires server setup.

  Backend API (For Multi-User or Cross-Device)
  If you need persistence across devices or multiple users, you'd need to connect to a
  backend service (like Firebase, Supabase, or a custom API) to save the tasks.
  */
  // State to store all tasks
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Complete Project Proposal",
      status: "not-started",
      description: "Write and submit the project proposal for the new client initiative"
    },
    {
      id: 2,
      title: "Review Code Changes",
      status: "in-progress",
      description: "Review pull requests and provide feedback to the team"
    },
    {
      id: 3,
      title: "Update Documentation",
      status: "done",
      description: "Update API documentation with latest endpoints"
    },
    {
      id: 4,
      title: "Team Meeting",
      status: "not-started",
      description: "Weekly sync with the development team"
    },
    {
      id: 5,
      title: "Fix Bug #1234",
      status: "in-progress",
      description: "Resolve the login authentication issue"
    },
    {
      id: 6,
      title: "Deploy to Production",
      status: "done",
      description: "Deploy the latest version to production environment"
    }
  ]);

  // State for save button position
  const [buttonPosition, setButtonPosition] = useState({ x: 20, y: 20 });
  
  // State to track API call status
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null); // 'success', 'error', null

  // Handle drag start for tasks
  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('taskId', taskId.toString());
    e.target.classList.add('dragging');
  };

  // Handle drag end for tasks
  const handleDragEnd = (e) => {
    e.target.classList.remove('dragging');
  };

  // Allow dropping for task columns
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Handle drop for tasks
  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    const taskId = parseInt(e.dataTransfer.getData('taskId'));
    const draggedTask = tasks.find(task => task.id === taskId);
    
    if (draggedTask && draggedTask.status !== targetStatus) {
      const updatedTasks = tasks.map(task =>
        task.id === taskId ? { ...task, status: targetStatus } : task
      );
      setTasks(updatedTasks);
    }
  };

  // Filter tasks by status
  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  // Save button drag handlers
  const handleButtonDragStart = (e) => {
    e.dataTransfer.setData('buttonId', 'saveButton');
    e.target.classList.add('dragging-button');
  };

  const handleButtonDragEnd = (e) => {
    e.target.classList.remove('dragging-button');
  };

  // Handle dropping the button anywhere on the dashboard
  const handleDashboardDragOver = (e) => {
    e.preventDefault();
  };

  const handleDashboardDrop = (e) => {
    e.preventDefault();
    const buttonId = e.dataTransfer.getData('buttonId');
    
    if (buttonId === 'saveButton') {
      // Calculate new position relative to dashboard
      const dashboard = document.querySelector('.dashboard-container');
      if (dashboard) {
        const rect = dashboard.getBoundingClientRect();
        const newX = e.clientX - rect.left - 50; // Center the button
        const newY = e.clientY - rect.top - 25;
        
        // Keep button within dashboard bounds
        const boundedX = Math.max(0, Math.min(newX, rect.width - 100));
        const boundedY = Math.max(0, Math.min(newY, rect.height - 50));
        
        setButtonPosition({ x: boundedX, y: boundedY });
      }
    }
  };

  // Save tasks to API
  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus(null);
    
    try {
      // Simulate API call - replace with actual API endpoint
      // This resolves as fast as the network allows
const response = await fetch('https://httpbin.org/post', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ tasks }),
}).catch(() => ({ 
  // This catch block triggers if offline, faking a successful response object
  ok: true, 
  json: async () => ({ tasks, mocked: true }) 
}));

const data = await response.json();
const success = response.ok;
console.log('data :', data);
      
      // For demo purposes, assume success
      // In real implementation, check response.ok
      //const success = true;
      
      if (success) {
        setSaveStatus('success');
        setTimeout(() => setSaveStatus(null), 3000);
        console.log('Tasks saved:', tasks);
      } else {
        throw new Error('Save failed');
      }
    } catch (error) {
      console.error('Error saving tasks:', error);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(null), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const statuses = [
    { id: 'not-started', title: 'Not Started', color: '#f44336' },
    { id: 'in-progress', title: 'In Progress', color: '#ff9800' },
    { id: 'done', title: 'Done', color: '#4caf50' }
  ];

  return (
    <div 
      className="dashboard-container"
      onDragOver={handleDashboardDragOver}
      onDrop={handleDashboardDrop}
    >
      <div className="app">
        <div className="header">
          <h1>Task Board</h1>
          <div className="save-status">
            {saveStatus === 'success' && (
              <div className="status-message success">✓ Tasks saved successfully!</div>
            )}
            {saveStatus === 'error' && (
              <div className="status-message error">✗ Failed to save tasks. Please try again.</div>
            )}
          </div>
        </div>
        
        <div className="board">
          {statuses.map(status => (
            <TaskColumn
              key={status.id}
              title={status.title}
              status={status.id}
              color={status.color}
              tasks={getTasksByStatus(status.id)}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            />
          ))}
        </div>
      </div>
      
      {/* Draggable Save Button */}
      <DraggableButton
        position={buttonPosition}
        onDragStart={handleButtonDragStart}
        onDragEnd={handleButtonDragEnd}
        onSave={handleSave}
        isSaving={isSaving}
      />
    </div>
  );
};

export default App;

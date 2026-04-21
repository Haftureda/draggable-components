import React from 'react';

const DraggableButton = ({ position, onDragStart, onDragEnd, onSave, isSaving }) => {
  return (
    <div
      className="draggable-save-button"
      style={{
        position: 'absolute',
        left: `${position.x}px`,
        top: `${position.y}px`,
        cursor: 'grab'
      }}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <button 
        onClick={onSave} 
        disabled={isSaving}
        className="save-button"
      >
        {isSaving ? (
          <>
            <span className="spinner"></span>
            Saving...
          </>
        ) : (
          '💾 Save Tasks'
        )}
      </button>
      <div className="drag-handle">⋮⋮</div>
    </div>
  );
};

export default DraggableButton;

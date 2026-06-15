'use client';

import { useState } from 'react';
import { Clock, Trash2 } from 'lucide-react';
import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onMove: (taskId: string, newStatus: Task['status']) => void;
  onDelete: (taskId: string) => void;
  onDragStart?: (taskId: string) => void;
  onDragEnd?: () => void;
}

export function TaskCard({ task, onMove, onDelete, onDragStart, onDragEnd }: TaskCardProps) {
  const [isDragging, setIsDragging] = useState(false);

  const formattedDate = new Date(task.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
    
    // Defer the opacity reduction to the next tick so the browser's drag image
    // has full opacity.
    setTimeout(() => {
      setIsDragging(true);
    }, 0);

    if (onDragStart) {
      onDragStart(task.id);
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    if (onDragEnd) {
      onDragEnd();
    }
  };

  return (
    <div 
      className={`task-card ${isDragging ? 'is-dragging' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="task-card-header">
        <h4 className="task-title">{task.title}</h4>
        <button 
          className="icon-btn delete-btn" 
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          <Trash2 size={14} />
        </button>
      </div>
      
      {task.description && (
        <p className="task-desc">{task.description}</p>
      )}

      <div className="task-card-footer">
        <span className="task-date">
          <Clock size={12} />
          {formattedDate}
        </span>
        <div className="task-actions">
          {task.status !== 'todo' && (
            <button className="move-btn" onClick={() => onMove(task.id, 'todo')}>To Do</button>
          )}
          {task.status !== 'in-progress' && (
            <button className="move-btn" onClick={() => onMove(task.id, 'in-progress')}>Doing</button>
          )}
          {task.status !== 'done' && (
            <button className="move-btn" onClick={() => onMove(task.id, 'done')}>Done</button>
          )}
        </div>
      </div>
    </div>
  );
}

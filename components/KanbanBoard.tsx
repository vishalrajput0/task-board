'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Task, TaskStatus } from '../types';
import { TaskCard } from './TaskCard';
import { NewTaskModal } from './NewTaskModal';
import { Plus } from 'lucide-react';

const COLUMNS: { id: TaskStatus; title: string; label: string }[] = [
  { id: 'todo', title: 'To Do', label: 'TODO' },
  { id: 'in-progress', title: 'In Progress', label: 'IN_PROGRESS' },
  { id: 'done', title: 'Done', label: 'DONE' }
];

export function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<TaskStatus | null>(null);

  const handleDragStart = (taskId: string) => {
    setDraggedTaskId(taskId);
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    if (dragOverColumn !== status) {
      setDragOverColumn(status);
    }
  };

  const handleDrop = async (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain') || draggedTaskId;
    if (taskId) {
      await handleMoveTask(taskId, status);
    }
    setDraggedTaskId(null);
    setDragOverColumn(null);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setTasks(data || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (title: string, description: string) => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert([{ title, description, status: 'todo' }])
        .select();

      if (error) throw error;
      if (data) setTasks([data[0], ...tasks]);
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error creating task:', error);
      alert('Failed to create task.');
    }
  };

  const handleMoveTask = async (taskId: string, newStatus: TaskStatus) => {
    try {
      // Optimistic update
      setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));

      const { error } = await supabase
        .from('tasks')
        .update({ status: newStatus })
        .eq('id', taskId);

      if (error) {
        throw error;
      }
    } catch (error) {
      console.error('Error updating task:', error);
      // Revert optimistic update on failure by re-fetching
      fetchTasks();
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    try {
      setTasks(tasks.filter(t => t.id !== taskId));
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId);

      if (error) throw error;
    } catch (error) {
      console.error('Error deleting task:', error);
      fetchTasks();
    }
  };

  const getTasksByStatus = (status: TaskStatus) => tasks.filter(t => t.status === status);

  if (loading) {
    return <div className="loading-state">Loading your tasks…</div>;
  }

  return (
    <div className="board-container">
      <header className="board-header">
        <h1>Task Board.</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} />
          New Task
        </button>
      </header>

      <div className={`kanban-grid ${draggedTaskId ? 'board-dragging' : ''}`}>
        {COLUMNS.map(column => (
          <div 
            key={column.id} 
            className={`kanban-column ${dragOverColumn === column.id ? 'drag-over' : ''}`} 
            data-status={column.id}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            <div className="column-header">
              <h2>{column.title}</h2>
              <span className="task-count">{getTasksByStatus(column.id).length}</span>
            </div>
            
            <div className="column-content">
              {getTasksByStatus(column.id).map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onMove={handleMoveTask}
                  onDelete={handleDeleteTask}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                />
              ))}
              
              {getTasksByStatus(column.id).length === 0 && (
                <div className="empty-state">No tasks yet.</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <NewTaskModal 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleCreateTask} 
        />
      )}
    </div>
  );
}

import React from 'react';
import '../styles/Calendar.css';

interface TaskModalProps {
  date: string;
  tasks: {
    exercise: boolean;
    eatHealthy: boolean;
    productive: boolean;
    social: boolean;
    sleep: boolean;
  };
  onClose: () => void;
  onToggle: (task: keyof TaskModalProps['tasks']) => void;
}

const TASKS_LABELS: Record<keyof TaskModalProps['tasks'], string> = {
  exercise: 'Exercise',
  eatHealthy: 'Eat Healthy',
  productive: 'Do some productive work',
  social: 'Time with friends / Gabi',
  sleep: '8 hours of sleep'
};

const TaskModal: React.FC<TaskModalProps> = ({ date, tasks, onClose, onToggle }) => {
  // Prevent click propagation to close modal when clicking inside content
  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const formattedDate = new Date(date).toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={handleContentClick}>
        <div className="modal-header">
          <h2>{formattedDate}</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="task-list">
          {(Object.keys(TASKS_LABELS) as Array<keyof typeof TASKS_LABELS>).map((taskKey) => (
            <label key={taskKey} className="task-item">
              <input
                type="checkbox"
                checked={tasks[taskKey] || false}
                onChange={() => onToggle(taskKey)}
              />
              <span className="task-label">{TASKS_LABELS[taskKey]}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskModal;

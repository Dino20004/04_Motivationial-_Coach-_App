import { useState, useEffect } from 'react';
import { Plus, CheckCircle2, Circle, Trash2, Star } from 'lucide-react';
import { UserProfile } from '../App';

interface Task {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  subtasks: SubTask[];
  createdAt: string;
}

interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

interface TaskManagerProps {
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
}

export function TaskManager({ userProfile, setUserProfile }: TaskManagerProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', priority: 'medium' as Task['priority'], subtasks: [''] });

  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  const saveTasks = (updatedTasks: Task[]) => {
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };

  const addTask = () => {
    if (!newTask.title.trim()) return;

    const task: Task = {
      id: Date.now().toString(),
      title: newTask.title,
      priority: newTask.priority,
      completed: false,
      subtasks: newTask.subtasks
        .filter(s => s.trim())
        .map((s, i) => ({
          id: `${Date.now()}-${i}`,
          title: s,
          completed: false,
        })),
      createdAt: new Date().toISOString(),
    };

    saveTasks([task, ...tasks]);
    setNewTask({ title: '', priority: 'medium', subtasks: [''] });
    setShowAddTask(false);
    
    // Award coins
    const updated = { ...userProfile, coins: userProfile.coins + 5 };
    setUserProfile(updated);
    localStorage.setItem('motivamind_profile', JSON.stringify(updated));
  };

  const toggleTask = (taskId: string) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        const newCompleted = !task.completed;
        if (newCompleted) {
          // Award coins for completing task
          const updated = { ...userProfile, coins: userProfile.coins + 10, streak: userProfile.streak + 1 };
          setUserProfile(updated);
          localStorage.setItem('motivamind_profile', JSON.stringify(updated));
        }
        return { ...task, completed: newCompleted };
      }
      return task;
    });
    saveTasks(updatedTasks);
  };

  const toggleSubtask = (taskId: string, subtaskId: string) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        const updatedSubtasks = task.subtasks.map(s =>
          s.id === subtaskId ? { ...s, completed: !s.completed } : s
        );
        const allCompleted = updatedSubtasks.every(s => s.completed);
        return { ...task, subtasks: updatedSubtasks, completed: allCompleted };
      }
      return task;
    });
    saveTasks(updatedTasks);
  };

  const deleteTask = (taskId: string) => {
    saveTasks(tasks.filter(t => t.id !== taskId));
  };

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return 'bg-[#7E2625] text-white';
      case 'medium': return 'bg-[#F1EC0B] text-[#292F17]';
      case 'low': return 'bg-[#868859] text-white';
    }
  };

  const completedToday = tasks.filter(t => {
    const today = new Date().toDateString();
    const taskDate = new Date(t.createdAt).toDateString();
    return t.completed && today === taskDate;
  }).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#868859] to-[#292F17] px-6 py-8 rounded-b-3xl shadow-lg">
        <h1 className="text-white mb-4">Task Manager</h1>
        <div className="flex gap-4">
          <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-2xl p-4">
            <p className="text-white/70 text-sm">Completed Today</p>
            <p className="text-white text-2xl">{completedToday}</p>
          </div>
          <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-2xl p-4">
            <p className="text-white/70 text-sm">Total Tasks</p>
            <p className="text-white text-2xl">{tasks.length}</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        {/* Add Task Button */}
        <button
          onClick={() => setShowAddTask(!showAddTask)}
          className="w-full py-4 bg-[#7E2625] text-white rounded-2xl hover:bg-[#6A201F] transition-colors flex items-center justify-center gap-2 shadow-lg"
        >
          <Plus className="w-5 h-5" />
          <span>Add New Task</span>
        </button>

        {/* Add Task Form */}
        {showAddTask && (
          <div className="bg-card rounded-2xl p-6 shadow-lg space-y-4">
            <input
              type="text"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              placeholder="Task title..."
              className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-input-background focus:outline-none focus:border-primary transition-colors"
            />

            <div>
              <label className="block text-card-foreground mb-2">Priority</label>
              <div className="flex gap-2">
                {(['high', 'medium', 'low'] as const).map(priority => (
                  <button
                    key={priority}
                    onClick={() => setNewTask({ ...newTask, priority })}
                    className={`flex-1 py-2 rounded-xl transition-all ${
                      newTask.priority === priority ? getPriorityColor(priority) : 'bg-secondary text-secondary-foreground'
                    }`}
                  >
                    {priority.charAt(0).toUpperCase() + priority.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-card-foreground mb-2">Subtasks (optional)</label>
              {newTask.subtasks.map((subtask, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={subtask}
                    onChange={(e) => {
                      const updated = [...newTask.subtasks];
                      updated[index] = e.target.value;
                      setNewTask({ ...newTask, subtasks: updated });
                    }}
                    placeholder={`Subtask ${index + 1}...`}
                    className="flex-1 px-4 py-2 rounded-xl border-2 border-border bg-input-background focus:outline-none focus:border-primary transition-colors"
                  />
                  {index === newTask.subtasks.length - 1 && (
                    <button
                      onClick={() => setNewTask({ ...newTask, subtasks: [...newTask.subtasks, ''] })}
                      className="px-4 py-2 bg-secondary text-secondary-foreground rounded-xl hover:bg-secondary/80"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={addTask}
                className="flex-1 py-3 bg-primary text-primary-foreground rounded-2xl hover:bg-primary/90 transition-colors"
              >
                Create Task
              </button>
              <button
                onClick={() => setShowAddTask(false)}
                className="px-6 py-3 bg-secondary text-secondary-foreground rounded-2xl hover:bg-secondary/80 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Tasks List */}
        {tasks.length === 0 ? (
          <div className="bg-card rounded-2xl p-12 text-center shadow-lg">
            <CheckCircle2 className="w-16 h-16 text-muted mx-auto mb-4" />
            <p className="text-muted-foreground">No tasks yet. Create your first task!</p>
          </div>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="bg-card rounded-2xl p-5 shadow-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3 flex-1">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="mt-1 flex-shrink-0"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-[#868859]" />
                    ) : (
                      <Circle className="w-6 h-6 text-muted" />
                    )}
                  </button>
                  <div className="flex-1">
                    <h3 className={`text-card-foreground ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                      {task.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`px-3 py-1 rounded-full text-sm ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      {task.completed && (
                        <span className="text-[#868859] text-sm flex items-center gap-1">
                          <Star className="w-4 h-4" fill="currentColor" />
                          +10 coins
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-destructive hover:text-destructive/80 p-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              {/* Subtasks */}
              {task.subtasks.length > 0 && (
                <div className="ml-9 space-y-2 mt-3">
                  {task.subtasks.map(subtask => (
                    <div
                      key={subtask.id}
                      onClick={() => toggleSubtask(task.id, subtask.id)}
                      className="flex items-center gap-3 p-2 bg-secondary/50 rounded-xl cursor-pointer hover:bg-secondary transition-colors"
                    >
                      {subtask.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-[#868859] flex-shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-muted flex-shrink-0" />
                      )}
                      <span className={subtask.completed ? 'text-muted-foreground line-through' : 'text-card-foreground'}>
                        {subtask.title}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

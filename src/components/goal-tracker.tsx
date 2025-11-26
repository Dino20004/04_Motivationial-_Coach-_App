import { useState, useEffect } from 'react';
import { Plus, Target, CheckCircle2, Circle, Trash2, Trophy, TrendingUp } from 'lucide-react';

interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'health' | 'career' | 'personal' | 'financial' | 'learning';
  progress: number;
  milestones: Milestone[];
  createdAt: string;
  completed: boolean;
}

interface Milestone {
  id: string;
  title: string;
  completed: boolean;
}

const CATEGORIES = [
  { value: 'health', label: 'Health & Fitness', color: 'bg-[#868859] text-white' },
  { value: 'career', label: 'Career', color: 'bg-[#7E2625] text-white' },
  { value: 'personal', label: 'Personal Growth', color: 'bg-[#F1EC0B] text-[#292F17]' },
  { value: 'financial', label: 'Financial', color: 'bg-[#3C1B0F] text-white' },
  { value: 'learning', label: 'Learning', color: 'bg-[#292F17] text-white' },
];

export function GoalTracker() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    category: 'personal' as Goal['category'],
    milestones: [''],
  });

  useEffect(() => {
    const saved = localStorage.getItem('goals');
    if (saved) {
      setGoals(JSON.parse(saved));
    }
  }, []);

  const saveGoals = (updatedGoals: Goal[]) => {
    setGoals(updatedGoals);
    localStorage.setItem('goals', JSON.stringify(updatedGoals));
  };

  const addGoal = () => {
    if (!newGoal.title.trim()) return;

    const goal: Goal = {
      id: Date.now().toString(),
      title: newGoal.title,
      description: newGoal.description,
      category: newGoal.category,
      progress: 0,
      milestones: newGoal.milestones
        .filter(m => m.trim())
        .map((m, i) => ({
          id: `${Date.now()}-${i}`,
          title: m,
          completed: false,
        })),
      createdAt: new Date().toISOString(),
      completed: false,
    };

    saveGoals([goal, ...goals]);
    setNewGoal({ title: '', description: '', category: 'personal', milestones: [''] });
    setShowAddGoal(false);
  };

  const toggleMilestone = (goalId: string, milestoneId: string) => {
    const updatedGoals = goals.map(goal => {
      if (goal.id === goalId) {
        const updatedMilestones = goal.milestones.map(m =>
          m.id === milestoneId ? { ...m, completed: !m.completed } : m
        );
        const progress = (updatedMilestones.filter(m => m.completed).length / updatedMilestones.length) * 100;
        return { ...goal, milestones: updatedMilestones, progress, completed: progress === 100 };
      }
      return goal;
    });
    saveGoals(updatedGoals);
  };

  const deleteGoal = (goalId: string) => {
    saveGoals(goals.filter(g => g.id !== goalId));
  };

  const stats = {
    total: goals.length,
    completed: goals.filter(g => g.completed).length,
    inProgress: goals.filter(g => !g.completed && g.progress > 0).length,
    notStarted: goals.filter(g => g.progress === 0).length,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#868859] to-[#292F17] px-6 py-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Target className="w-6 h-6 text-[#F1EC0B]" />
          </div>
          <div>
            <h1 className="text-white">Goals</h1>
            <p className="text-white/80 text-sm">Achieve your dreams</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-white text-xl mb-1">{stats.total}</div>
            <div className="text-white/70 text-xs">Total</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-white text-xl mb-1">{stats.completed}</div>
            <div className="text-white/70 text-xs">Done</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-white text-xl mb-1">{stats.inProgress}</div>
            <div className="text-white/70 text-xs">Active</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-white text-xl mb-1">{stats.notStarted}</div>
            <div className="text-white/70 text-xs">New</div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Add Goal Button */}
        <button
          onClick={() => setShowAddGoal(!showAddGoal)}
          className="w-full py-4 bg-[#7E2625] text-white rounded-2xl hover:bg-[#6A201F] transition-colors flex items-center justify-center gap-2 shadow-lg"
        >
          <Plus className="w-5 h-5" />
          <span>Create New Goal</span>
        </button>

        {/* Add Goal Form */}
        {showAddGoal && (
          <div className="bg-card rounded-2xl p-6 shadow-lg space-y-4">
            <h3 className="text-card-foreground">New Goal</h3>
          
            <input
              type="text"
              value={newGoal.title}
              onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
              placeholder="Goal title..."
              className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-input-background focus:outline-none focus:border-primary transition-colors"
            />

            <textarea
              value={newGoal.description}
              onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
              placeholder="Describe your goal..."
              className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-input-background focus:outline-none focus:border-primary transition-colors resize-none"
              rows={3}
            />

            <select
              value={newGoal.category}
              onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value as Goal['category'] })}
              className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-input-background focus:outline-none focus:border-primary transition-colors"
            >
              {CATEGORIES.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>

            <div>
              <label className="block text-card-foreground mb-2">Milestones</label>
              {newGoal.milestones.map((milestone, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={milestone}
                    onChange={(e) => {
                      const updated = [...newGoal.milestones];
                      updated[index] = e.target.value;
                      setNewGoal({ ...newGoal, milestones: updated });
                    }}
                    placeholder={`Milestone ${index + 1}...`}
                    className="flex-1 px-4 py-2 rounded-xl border-2 border-border bg-input-background focus:outline-none focus:border-primary transition-colors"
                  />
                  {index === newGoal.milestones.length - 1 && (
                    <button
                      onClick={() => setNewGoal({ ...newGoal, milestones: [...newGoal.milestones, ''] })}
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
                onClick={addGoal}
                className="flex-1 py-3 bg-primary text-primary-foreground rounded-2xl hover:bg-primary/90 transition-colors"
              >
                Create Goal
              </button>
              <button
                onClick={() => setShowAddGoal(false)}
                className="px-6 py-3 bg-secondary text-secondary-foreground rounded-2xl hover:bg-secondary/80 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Goals List */}
        <div className="space-y-4">
          {goals.length === 0 ? (
            <div className="bg-card rounded-2xl p-12 text-center shadow-lg">
              <Target className="w-16 h-16 text-muted mx-auto mb-4" />
              <p className="text-muted-foreground">No goals yet. Create your first goal to get started!</p>
            </div>
          ) : (
            goals.map(goal => {
              const category = CATEGORIES.find(c => c.value === goal.category);
              return (
                <div key={goal.id} className="bg-card rounded-2xl p-6 shadow-lg">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-card-foreground">{goal.title}</h3>
                        {goal.completed && <Trophy className="w-5 h-5 text-[#F1EC0B]" />}
                      </div>
                      <p className="text-muted-foreground mb-2">{goal.description}</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm ${category?.color}`}>
                        {category?.label}
                      </span>
                    </div>
                    <button
                      onClick={() => deleteGoal(goal.id)}
                      className="text-destructive hover:text-destructive/80 p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-muted-foreground text-sm">Progress</span>
                      <span className="text-primary">{Math.round(goal.progress)}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${goal.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Milestones */}
                  <div className="space-y-2">
                    {goal.milestones.map(milestone => (
                      <div
                        key={milestone.id}
                        onClick={() => toggleMilestone(goal.id, milestone.id)}
                        className="flex items-center gap-3 p-3 bg-secondary/30 rounded-xl cursor-pointer hover:bg-secondary/50 transition-colors"
                      >
                        {milestone.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        ) : (
                          <Circle className="w-5 h-5 text-muted flex-shrink-0" />
                        )}
                        <span className={milestone.completed ? 'text-muted-foreground line-through' : 'text-card-foreground'}>
                          {milestone.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
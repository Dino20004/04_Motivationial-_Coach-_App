import { UserProfile } from '../App';
import { Sparkles, Heart, Target, CheckSquare, MessageCircle, Flame, Coins, Timer, TrendingUp, Clock, Award } from 'lucide-react';
import { useState, useEffect } from 'react';
import { generateDailyMotivation } from './nlp-engine';

interface HomeDashboardProps {
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
  setActiveScreen: (screen: any) => void;
}

export function HomeDashboard({ userProfile, setUserProfile, setActiveScreen }: HomeDashboardProps) {
  const [dailyMotivation, setDailyMotivation] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [tasksCompleted, setTasksCompleted] = useState(0);
  const [totalTasks, setTotalTasks] = useState(0);

  useEffect(() => {
    // Generate daily motivation
    const motivation = generateDailyMotivation(userProfile);
    setDailyMotivation(motivation);

    // Update time
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);

    // Load tasks
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    setTotalTasks(tasks.length);
    setTasksCompleted(tasks.filter((t: any) => t.completed).length);

    return () => clearInterval(timer);
  }, [userProfile]);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getAvatarEmoji = () => {
    switch (userProfile.avatarMood) {
      case 'happy': return '😊';
      case 'excited': return '🤩';
      case 'tired': return '😴';
      default: return '🙂';
    }
  };

  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#868859] to-[#292F17] px-6 pt-12 pb-8 rounded-b-[2rem]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-white/80">{getGreeting()}</p>
            <h1 className="text-white">{userProfile.name}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
              <Coins className="w-4 h-4 text-[#F1EC0B]" />
              <span className="text-white">{userProfile.coins}</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#F1EC0B]" />
              <span className="text-white">{userProfile.streak}</span>
            </div>
          </div>
        </div>

        {/* Avatar */}
        <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-4xl">
            {getAvatarEmoji()}
          </div>
          <div className="flex-1">
            <p className="text-white">Your buddy is feeling {userProfile.avatarMood}!</p>
            <button
              onClick={() => setActiveScreen('avatar')}
              className="text-[#F1EC0B] text-sm mt-1"
            >
              View avatar →
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-6">
        {/* Daily Motivation Card */}
        <div className="bg-gradient-to-br from-[#F1EC0B] to-[#E5E020] rounded-2xl p-6 shadow-lg mb-6">
          <div className="flex items-start gap-3 mb-3">
            <Sparkles className="w-6 h-6 text-[#292F17] flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-[#292F17] mb-2">Today's Motivation</h3>
              <p className="text-[#3C1B0F]">{dailyMotivation}</p>
            </div>
          </div>
          <button
            onClick={() => setActiveScreen('motivation')}
            className="text-[#7E2625]"
          >
            Get more insights →
          </button>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className="text-foreground mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setActiveScreen('mood')}
              className="bg-card rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-[#868859]/10 rounded-full flex items-center justify-center mb-3">
                <Heart className="w-6 h-6 text-[#868859]" />
              </div>
              <p className="text-card-foreground">Log Mood</p>
            </button>

            <button
              onClick={() => setActiveScreen('goals')}
              className="bg-card rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-[#868859]/10 rounded-full flex items-center justify-center mb-3">
                <Target className="w-6 h-6 text-[#868859]" />
              </div>
              <p className="text-card-foreground">Add Goal</p>
            </button>

            <button
              onClick={() => setActiveScreen('tasks')}
              className="bg-card rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-[#868859]/10 rounded-full flex items-center justify-center mb-3">
                <CheckSquare className="w-6 h-6 text-[#868859]" />
              </div>
              <p className="text-card-foreground">Add Task</p>
            </button>

            <button
              onClick={() => setActiveScreen('chat')}
              className="bg-card rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-[#868859]/10 rounded-full flex items-center justify-center mb-3">
                <MessageCircle className="w-6 h-6 text-[#868859]" />
              </div>
              <p className="text-card-foreground">Chat AI</p>
            </button>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="mb-6">
          <h3 className="text-foreground mb-4">Today's Progress</h3>
          <div className="bg-card rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#868859]/10 rounded-full flex items-center justify-center">
                  <CheckSquare className="w-5 h-5 text-[#868859]" />
                </div>
                <div>
                  <p className="text-card-foreground">Tasks Completed</p>
                  <p className="text-muted-foreground">{tasksCompleted} of {totalTasks}</p>
                </div>
              </div>
              <div className="text-[#868859]">{totalTasks > 0 ? Math.round((tasksCompleted / totalTasks) * 100) : 0}%</div>
            </div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div
                className="bg-[#868859] h-2 rounded-full transition-all duration-500"
                style={{ width: `${totalTasks > 0 ? (tasksCompleted / totalTasks) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>

        {/* Focus Mode Quick Access */}
        <button
          onClick={() => setActiveScreen('focus')}
          className="w-full bg-gradient-to-r from-[#7E2625] to-[#9B2F2D] text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Timer className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="text-white">Start Focus Session</p>
                <p className="text-white/80 text-sm">Deep work time</p>
              </div>
            </div>
            <Clock className="w-6 h-6 text-white/60" />
          </div>
        </button>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-card rounded-2xl p-4 shadow-sm text-center">
            <div className="w-10 h-10 bg-[#F1EC0B]/20 rounded-full flex items-center justify-center mx-auto mb-2">
              <Flame className="w-5 h-5 text-[#F1EC0B]" />
            </div>
            <p className="text-card-foreground">{userProfile.streak}</p>
            <p className="text-muted-foreground text-sm">Day Streak</p>
          </div>
          <div className="bg-card rounded-2xl p-4 shadow-sm text-center">
            <div className="w-10 h-10 bg-[#868859]/20 rounded-full flex items-center justify-center mx-auto mb-2">
              <Award className="w-5 h-5 text-[#868859]" />
            </div>
            <p className="text-card-foreground">{userProfile.coins}</p>
            <p className="text-muted-foreground text-sm">Coins</p>
          </div>
          <div className="bg-card rounded-2xl p-4 shadow-sm text-center">
            <div className="w-10 h-10 bg-[#7E2625]/20 rounded-full flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-[#7E2625]" />
            </div>
            <p className="text-card-foreground">{userProfile.goals.length}</p>
            <p className="text-muted-foreground text-sm">Goals</p>
          </div>
        </div>
      </div>
    </div>
  );
}

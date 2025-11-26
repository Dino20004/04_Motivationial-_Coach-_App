import { useState, useEffect } from 'react';
import { OnboardingFlow } from './components/onboarding-flow';
import { HomeDashboard } from './components/home-dashboard';
import { ChatInterface } from './components/chat-interface';
import { MoodTracker } from './components/mood-tracker';
import { GoalTracker } from './components/goal-tracker';
import { TaskManager } from './components/task-manager';
import { MotivationEngine } from './components/motivation-engine';
import { FocusBubble } from './components/focus-bubble';
import { AvatarEvolution } from './components/avatar-evolution';
import { CycleTracker } from './components/cycle-tracker';
import { SuccessStories } from './components/success-stories';
import { Settings } from './components/settings';
import { Home, MessageCircle, Heart, Target, CheckSquare, Sparkles, Timer, User, Activity, TrendingUp, Settings as SettingsIcon } from 'lucide-react';

export interface UserProfile {
  name: string;
  gender: 'male' | 'female' | 'other';
  goals: string[];
  cycleTrackingEnabled: boolean;
  coins: number;
  streak: number;
  avatarMood: 'happy' | 'tired' | 'excited' | 'neutral';
}

export default function App() {
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [activeScreen, setActiveScreen] = useState<'home' | 'chat' | 'mood' | 'goals' | 'tasks' | 'motivation' | 'focus' | 'avatar' | 'cycle' | 'stories' | 'settings'>('home');

  useEffect(() => {
    const savedProfile = localStorage.getItem('motivamind_profile');
    const savedOnboarding = localStorage.getItem('motivamind_onboarded');
    
    if (savedProfile && savedOnboarding) {
      setUserProfile(JSON.parse(savedProfile));
      setHasOnboarded(true);
    }
  }, []);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    setHasOnboarded(true);
    localStorage.setItem('motivamind_profile', JSON.stringify(profile));
    localStorage.setItem('motivamind_onboarded', 'true');
  };

  if (!hasOnboarded || !userProfile) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <div className="pb-20">
        {activeScreen === 'home' && <HomeDashboard userProfile={userProfile} setUserProfile={setUserProfile} setActiveScreen={setActiveScreen} />}
        {activeScreen === 'chat' && <ChatInterface userProfile={userProfile} />}
        {activeScreen === 'mood' && <MoodTracker userProfile={userProfile} />}
        {activeScreen === 'goals' && <GoalTracker />}
        {activeScreen === 'tasks' && <TaskManager userProfile={userProfile} setUserProfile={setUserProfile} />}
        {activeScreen === 'motivation' && <MotivationEngine userProfile={userProfile} />}
        {activeScreen === 'focus' && <FocusBubble />}
        {activeScreen === 'avatar' && <AvatarEvolution userProfile={userProfile} setUserProfile={setUserProfile} />}
        {activeScreen === 'cycle' && userProfile.cycleTrackingEnabled && <CycleTracker />}
        {activeScreen === 'stories' && <SuccessStories />}
        {activeScreen === 'settings' && <Settings userProfile={userProfile} setUserProfile={setUserProfile} setHasOnboarded={setHasOnboarded} />}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg">
        <div className="max-w-md mx-auto px-4 py-2">
          <div className="flex items-center justify-around">
            <button
              onClick={() => setActiveScreen('home')}
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all ${
                activeScreen === 'home' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-xs">Home</span>
            </button>
            <button
              onClick={() => setActiveScreen('chat')}
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all ${
                activeScreen === 'chat' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-xs">Coach</span>
            </button>
            <button
              onClick={() => setActiveScreen('mood')}
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all ${
                activeScreen === 'mood' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
              }`}
            >
              <Heart className="w-5 h-5" />
              <span className="text-xs">Mood</span>
            </button>
            <button
              onClick={() => setActiveScreen('stories')}
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all ${
                activeScreen === 'stories' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <span className="text-xs">Stories</span>
            </button>
            <button
              onClick={() => setActiveScreen('settings')}
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all ${
                activeScreen === 'settings' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
              }`}
            >
              <SettingsIcon className="w-5 h-5" />
              <span className="text-xs">More</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

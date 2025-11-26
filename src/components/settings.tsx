import { UserProfile } from '../App';
import { Settings as SettingsIcon, User, Bell, Palette, Music, LogOut, Moon, Sun, Activity, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface SettingsProps {
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
  setHasOnboarded: (value: boolean) => void;
}

export function Settings({ userProfile, setUserProfile, setHasOnboarded }: SettingsProps) {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const toggleCycleTracking = () => {
    const updated = { ...userProfile, cycleTrackingEnabled: !userProfile.cycleTrackingEnabled };
    setUserProfile(updated);
    localStorage.setItem('motivamind_profile', JSON.stringify(updated));
  };

  const resetApp = () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      localStorage.clear();
      setHasOnboarded(false);
    }
  };

  const exportData = () => {
    const data = {
      profile: userProfile,
      tasks: JSON.parse(localStorage.getItem('tasks') || '[]'),
      goals: JSON.parse(localStorage.getItem('goals') || '[]'),
      moods: JSON.parse(localStorage.getItem('moodEntries') || '[]'),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'motivamind-data.json';
    a.click();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#868859] to-[#292F17] px-6 py-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <SettingsIcon className="w-6 h-6 text-[#F1EC0B]" />
          </div>
          <div>
            <h1 className="text-white">Settings</h1>
            <p className="text-white/80 text-sm">Customize your experience</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        {/* Profile Section */}
        <div className="bg-card rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <User className="w-5 h-5 text-primary" />
            <h3 className="text-card-foreground">Profile</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-card-foreground">Name</p>
                <p className="text-muted-foreground text-sm">{userProfile.name}</p>
              </div>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-card-foreground">Gender</p>
                <p className="text-muted-foreground text-sm capitalize">{userProfile.gender}</p>
              </div>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-card-foreground">Goals</p>
                <p className="text-muted-foreground text-sm">{userProfile.goals.length} selected</p>
              </div>
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-card rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <Palette className="w-5 h-5 text-primary" />
            <h3 className="text-card-foreground">Appearance</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                {darkMode ? <Moon className="w-5 h-5 text-muted-foreground" /> : <Sun className="w-5 h-5 text-muted-foreground" />}
                <div>
                  <p className="text-card-foreground">Dark Mode</p>
                  <p className="text-muted-foreground text-sm">Switch to {darkMode ? 'light' : 'dark'} theme</p>
                </div>
              </div>
              <button
                onClick={toggleDarkMode}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  darkMode ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    darkMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-card rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-primary" />
            <h3 className="text-card-foreground">Notifications</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-card-foreground">Daily Reminders</p>
                <p className="text-muted-foreground text-sm">Get motivated every day</p>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Tracking */}
        <div className="bg-card rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <Activity className="w-5 h-5 text-primary" />
            <h3 className="text-card-foreground">Tracking</h3>
          </div>
          <div className="space-y-3">
            {userProfile.gender === 'female' && (
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-card-foreground">Cycle Tracking</p>
                  <p className="text-muted-foreground text-sm">Mood predictions based on cycle</p>
                </div>
                <button
                  onClick={toggleCycleTracking}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    userProfile.cycleTrackingEnabled ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      userProfile.cycleTrackingEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Music Playlists */}
        <div className="bg-card rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <Music className="w-5 h-5 text-primary" />
            <h3 className="text-card-foreground">Music Preferences</h3>
          </div>
          <p className="text-muted-foreground text-sm mb-3">
            Manage your motivational music playlists for focus sessions and coaching
          </p>
          <button className="w-full py-3 bg-secondary text-secondary-foreground rounded-xl hover:bg-secondary/80 transition-colors">
            Manage YouTube Music Links
          </button>
        </div>

        {/* Data Management */}
        <div className="bg-card rounded-2xl p-5 shadow-lg">
          <h3 className="text-card-foreground mb-4">Data Management</h3>
          <div className="space-y-2">
            <button
              onClick={exportData}
              className="w-full py-3 bg-secondary text-secondary-foreground rounded-xl hover:bg-secondary/80 transition-colors"
            >
              Export My Data
            </button>
            <button
              onClick={resetApp}
              className="w-full py-3 bg-destructive text-destructive-foreground rounded-xl hover:bg-destructive/90 transition-colors flex items-center justify-center gap-2"
            >
              <Trash2 className="w-5 h-5" />
              <span>Reset All Data</span>
            </button>
          </div>
        </div>

        {/* About */}
        <div className="bg-card rounded-2xl p-5 shadow-lg">
          <h3 className="text-card-foreground mb-3">About MotivaMind</h3>
          <p className="text-muted-foreground text-sm mb-4">
            MotivaMind is your AI-powered personal motivation coach, designed to help you achieve your goals through intelligent NLP-driven guidance, mood tracking, and personalized support.
          </p>
          <div className="space-y-2 text-sm">
            <p className="text-muted-foreground">Version 1.0.0</p>
            <p className="text-muted-foreground">© 2025 MotivaMind</p>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="bg-[#F1EC0B]/10 border-l-4 border-[#F1EC0B] rounded-r-2xl p-4 mb-6">
          <p className="text-card-foreground mb-2">Privacy First</p>
          <p className="text-muted-foreground text-sm">
            All your data is stored locally on your device. We don't collect or share any personal information.
          </p>
        </div>
      </div>
    </div>
  );
}

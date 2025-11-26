import { useState, useEffect } from 'react';
import { Smile, Meh, Frown, TrendingUp, Calendar, Heart } from 'lucide-react';
import { UserProfile } from '../App';

interface MoodEntry {
  date: string;
  mood: 'great' | 'good' | 'okay' | 'bad' | 'terrible';
  note?: string;
}

const MOODS = [
  { value: 'great', label: 'Great', emoji: '😄', color: 'bg-[#868859]' },
  { value: 'good', label: 'Good', emoji: '🙂', color: 'bg-[#A8AA8A]' },
  { value: 'okay', label: 'Okay', emoji: '😐', color: 'bg-[#F1EC0B]' },
  { value: 'bad', label: 'Bad', emoji: '😟', color: 'bg-[#3C1B0F]' },
  { value: 'terrible', label: 'Terrible', emoji: '😢', color: 'bg-[#7E2625]' },
];

interface MoodTrackerProps {
  userProfile: UserProfile;
}

export function MoodTracker({ userProfile }: MoodTrackerProps) {
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  const [selectedMood, setSelectedMood] = useState<MoodEntry['mood'] | null>(null);
  const [note, setNote] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('moodEntries');
    if (saved) {
      setMoodEntries(JSON.parse(saved));
    }
  }, []);

  const saveMood = () => {
    if (!selectedMood) return;

    const newEntry: MoodEntry = {
      date: new Date().toISOString(),
      mood: selectedMood,
      note: note.trim() || undefined,
    };

    const updated = [newEntry, ...moodEntries].slice(0, 30); // Keep last 30 entries
    setMoodEntries(updated);
    localStorage.setItem('moodEntries', JSON.stringify(updated));

    setSelectedMood(null);
    setNote('');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const getMoodStats = () => {
    if (moodEntries.length === 0) return null;

    const last7Days = moodEntries.slice(0, 7);
    const moodValues = { great: 5, good: 4, okay: 3, bad: 2, terrible: 1 };
    const average = last7Days.reduce((sum, entry) => sum + moodValues[entry.mood], 0) / last7Days.length;

    return {
      average: average.toFixed(1),
      total: last7Days.length,
      trend: average > 3.5 ? 'positive' : average > 2.5 ? 'stable' : 'needs attention',
    };
  };

  const stats = getMoodStats();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#868859] to-[#292F17] px-6 py-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Heart className="w-6 h-6 text-[#F1EC0B]" />
          </div>
          <div>
            <h1 className="text-white">Mood Tracker</h1>
            <p className="text-white/80 text-sm">Track your emotional journey</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Log Mood Section */}
        <div className="bg-card rounded-2xl p-6 shadow-lg">
          <h2 className="text-card-foreground mb-4">How are you feeling today?</h2>
        
          <div className="grid grid-cols-5 gap-3 mb-6">
            {MOODS.map((mood) => (
              <button
                key={mood.value}
                onClick={() => setSelectedMood(mood.value as MoodEntry['mood'])}
                className={`p-4 rounded-2xl border-2 transition-all hover:scale-105 ${
                  selectedMood === mood.value
                    ? 'border-primary bg-primary/10 shadow-lg'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="text-4xl mb-2">{mood.emoji}</div>
                <div className="text-card-foreground text-sm">{mood.label}</div>
              </button>
            ))}
          </div>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note about your mood (optional)..."
            className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-input-background focus:outline-none focus:border-primary transition-colors resize-none"
            rows={3}
          />

          <button
            onClick={saveMood}
            disabled={!selectedMood}
            className="w-full mt-4 py-4 bg-[#7E2625] text-white rounded-2xl hover:bg-[#6A201F] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg"
          >
            Log Mood
          </button>

          {showSuccess && (
            <div className="mt-4 p-3 bg-[#868859]/10 border-2 border-[#868859] rounded-2xl text-[#292F17] text-center">
              Mood logged successfully! 🎉
            </div>
          )}
        </div>

        {/* Stats Section */}
        {stats && (
          <div className="bg-card rounded-2xl p-6 shadow-lg">
            <h3 className="text-card-foreground mb-4">Your Mood Insights (Last 7 Days)</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-primary/10 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground text-sm">Average</span>
                </div>
                <div className="text-card-foreground text-2xl">{stats.average}/5.0</div>
              </div>
              <div className="p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground text-sm">Entries</span>
                </div>
                <div className="text-card-foreground text-2xl">{stats.total} days</div>
              </div>
              <div className="p-4 bg-[#868859]/10 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Smile className="w-5 h-5 text-[#868859]" />
                  <span className="text-muted-foreground text-sm">Trend</span>
                </div>
                <div className="text-card-foreground capitalize">{stats.trend}</div>
              </div>
            </div>
          </div>
        )}

        {/* History Section */}
        <div className="bg-card rounded-2xl p-6 shadow-lg">
          <h3 className="text-card-foreground mb-4">Mood History</h3>
          {moodEntries.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No mood entries yet. Start tracking your mood above!</p>
          ) : (
            <div className="space-y-3">
              {moodEntries.slice(0, 10).map((entry, index) => {
                const mood = MOODS.find(m => m.value === entry.mood);
                const date = new Date(entry.date);
                return (
                  <div key={index} className="flex items-center gap-4 p-4 bg-secondary/30 rounded-xl">
                    <div className="text-3xl">{mood?.emoji}</div>
                    <div className="flex-1">
                      <div className="text-card-foreground">{mood?.label}</div>
                      <div className="text-muted-foreground text-sm">
                        {date.toLocaleDateString()} at {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                      {entry.note && <p className="text-muted-foreground mt-1 italic">"{entry.note}"</p>}
                    </div>
                    <div className={`w-3 h-3 rounded-full ${mood?.color}`}></div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
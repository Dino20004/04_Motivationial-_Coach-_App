import { useState, useEffect } from 'react';
import { Calendar, Heart, TrendingUp, AlertCircle } from 'lucide-react';

interface CycleEntry {
  date: string;
  phase: 'menstrual' | 'follicular' | 'ovulation' | 'luteal';
}

export function CycleTracker() {
  const [lastPeriodDate, setLastPeriodDate] = useState('');
  const [cycleLength, setCycleLength] = useState(28);
  const [currentPhase, setCurrentPhase] = useState<CycleEntry['phase']>('follicular');
  const [daysUntilNext, setDaysUntilNext] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('cycle_data');
    if (saved) {
      const data = JSON.parse(saved);
      setLastPeriodDate(data.lastPeriodDate);
      setCycleLength(data.cycleLength);
      calculatePhase(data.lastPeriodDate, data.cycleLength);
    }
  }, []);

  const calculatePhase = (startDate: string, length: number) => {
    if (!startDate) return;

    const start = new Date(startDate);
    const today = new Date();
    const daysSinceStart = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    const dayInCycle = daysSinceStart % length;

    let phase: CycleEntry['phase'] = 'follicular';
    if (dayInCycle <= 5) phase = 'menstrual';
    else if (dayInCycle <= 13) phase = 'follicular';
    else if (dayInCycle <= 16) phase = 'ovulation';
    else phase = 'luteal';

    setCurrentPhase(phase);
    setDaysUntilNext(length - dayInCycle);
  };

  const saveData = () => {
    const data = { lastPeriodDate, cycleLength };
    localStorage.setItem('cycle_data', JSON.stringify(data));
    calculatePhase(lastPeriodDate, cycleLength);
  };

  const phaseInfo = {
    menstrual: {
      name: 'Menstrual Phase',
      emoji: '🌙',
      color: 'bg-[#7E2625]',
      mood: 'You may feel low energy and emotional. This is your time for rest and self-care.',
      motivation: 'Be gentle with yourself. Light activities and rest are your friends.',
      tips: ['Rest more', 'Stay warm', 'Gentle yoga', 'Iron-rich foods'],
    },
    follicular: {
      name: 'Follicular Phase',
      emoji: '🌱',
      color: 'bg-[#868859]',
      mood: 'Rising energy and optimism. Great time for new projects!',
      motivation: 'Channel this energy into your goals. You\'re at your creative peak!',
      tips: ['Start new projects', 'Social activities', 'Intense workouts', 'Try new things'],
    },
    ovulation: {
      name: 'Ovulation Phase',
      emoji: '✨',
      color: 'bg-[#F1EC0B]',
      mood: 'Peak energy and confidence. You\'re unstoppable!',
      motivation: 'This is your power phase. Tackle the biggest challenges!',
      tips: ['Important meetings', 'Challenging workouts', 'Social events', 'Public speaking'],
    },
    luteal: {
      name: 'Luteal Phase',
      emoji: '🍂',
      color: 'bg-[#3C1B0F]',
      mood: 'Energy naturally declines. Time to slow down and reflect.',
      motivation: 'Focus on completing tasks rather than starting new ones.',
      tips: ['Complete projects', 'Organize', 'Comfort food OK', 'Self-compassion'],
    },
  };

  const info = phaseInfo[currentPhase];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#868859] to-[#292F17] px-6 py-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Heart className="w-6 h-6 text-[#F1EC0B]" />
          </div>
          <div>
            <h1 className="text-white">Cycle Tracking</h1>
            <p className="text-white/80 text-sm">Understand your natural rhythm</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Setup Form */}
        {!lastPeriodDate && (
          <div className="bg-card rounded-2xl p-6 shadow-lg">
            <h3 className="text-card-foreground mb-4">Set Up Cycle Tracking</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-card-foreground mb-2">First day of last period</label>
                <input
                  type="date"
                  value={lastPeriodDate}
                  onChange={(e) => setLastPeriodDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-input-background focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="block text-card-foreground mb-2">Average cycle length (days)</label>
                <input
                  type="number"
                  value={cycleLength}
                  onChange={(e) => setCycleLength(Number(e.target.value))}
                  min="21"
                  max="35"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-input-background focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <button
                onClick={saveData}
                disabled={!lastPeriodDate}
                className="w-full py-3 bg-[#7E2625] text-white rounded-2xl hover:bg-[#6A201F] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Start Tracking
              </button>
            </div>
          </div>
        )}

        {lastPeriodDate && (
          <>
            {/* Current Phase Card */}
            <div className={`${info.color} text-white rounded-3xl p-6 shadow-xl`}>
              <div className="text-center mb-4">
                <div className="text-6xl mb-3">{info.emoji}</div>
                <h2 className="text-white mb-2">{info.name}</h2>
                <p className="text-white/90">{info.mood}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                <p className="text-white">{info.motivation}</p>
              </div>
            </div>

            {/* Next Period Countdown */}
            <div className="bg-card rounded-2xl p-5 shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="w-6 h-6 text-primary" />
                <h3 className="text-card-foreground">Next Period</h3>
              </div>
              <div className="text-center py-4">
                <p className="text-4xl text-primary mb-2">{daysUntilNext}</p>
                <p className="text-muted-foreground">days until next period</p>
              </div>
            </div>

            {/* Tips for Current Phase */}
            <div className="bg-card rounded-2xl p-5 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
                <h3 className="text-card-foreground">What to Focus On</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {info.tips.map((tip, index) => (
                  <div key={index} className="bg-secondary/50 rounded-xl p-3 text-center">
                    <p className="text-card-foreground">{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* All Phases Overview */}
            <div className="bg-card rounded-2xl p-5 shadow-lg">
              <h3 className="text-card-foreground mb-4">Understanding Your Cycle</h3>
              <div className="space-y-3">
                {Object.entries(phaseInfo).map(([key, phase]) => (
                  <div
                    key={key}
                    className={`p-4 rounded-xl ${
                      currentPhase === key ? 'bg-primary/10 border-2 border-primary' : 'bg-secondary/30'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-3xl">{phase.emoji}</div>
                      <div className="flex-1">
                        <h4 className="text-card-foreground mb-1">{phase.name}</h4>
                        <p className="text-muted-foreground text-sm">{phase.mood}</p>
                      </div>
                      {currentPhase === key && (
                        <span className="text-primary text-sm">Current</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Important Note */}
            <div className="bg-[#F1EC0B]/10 border-l-4 border-[#F1EC0B] rounded-r-2xl p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#3C1B0F] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#3C1B0F] mb-2">Important Note</p>
                  <p className="text-muted-foreground text-sm">
                    This tracking is for motivational and self-awareness purposes only. For health concerns, always consult with a healthcare professional.
                  </p>
                </div>
              </div>
            </div>

            {/* Update Button */}
            <button
              onClick={() => setLastPeriodDate('')}
              className="w-full py-3 bg-secondary text-secondary-foreground rounded-2xl hover:bg-secondary/80 transition-colors"
            >
              Update Cycle Information
            </button>
          </>
        )}
      </div>
    </div>
  );
}

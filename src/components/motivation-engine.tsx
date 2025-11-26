import { UserProfile } from '../App';
import { Brain, Heart, Target, TrendingUp, Zap, Music } from 'lucide-react';
import { useState, useEffect } from 'react';
import { analyzeMessage } from './nlp-engine';

interface MotivationEngineProps {
  userProfile: UserProfile;
}

export function MotivationEngine({ userProfile }: MotivationEngineProps) {
  const [analysis, setAnalysis] = useState({
    moodScore: 0,
    progressScore: 0,
    overallSentiment: 'positive' as 'positive' | 'neutral' | 'negative',
  });

  useEffect(() => {
    // Analyze recent mood entries
    const moods = JSON.parse(localStorage.getItem('moodEntries') || '[]');
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const goals = JSON.parse(localStorage.getItem('goals') || '[]');

    // Calculate mood score
    const recentMoods = moods.slice(0, 7);
    const moodValues = { great: 5, good: 4, okay: 3, bad: 2, terrible: 1 };
    const avgMood = recentMoods.length > 0
      ? recentMoods.reduce((sum: number, entry: any) => sum + moodValues[entry.mood as keyof typeof moodValues], 0) / recentMoods.length
      : 3;

    // Calculate progress score
    const completedTasks = tasks.filter((t: any) => t.completed).length;
    const totalTasks = tasks.length;
    const taskProgress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

    const completedGoals = goals.filter((g: any) => g.completed).length;
    const totalGoals = goals.length;
    const goalProgress = totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0;

    const progressScore = (taskProgress + goalProgress) / 2;

    setAnalysis({
      moodScore: (avgMood / 5) * 100,
      progressScore,
      overallSentiment: avgMood > 3.5 ? 'positive' : avgMood > 2.5 ? 'neutral' : 'negative',
    });
  }, []);

  const getMicroChallenge = () => {
    const challenges = [
      '5-minute meditation session',
      'Write down 3 things you\'re grateful for',
      'Do 10 push-ups or stretches',
      'Drink a full glass of water',
      'Send a kind message to someone',
      'Take a 10-minute walk outside',
      'Read 5 pages of a book',
      'Complete one small task you\'ve been avoiding',
      'Practice deep breathing for 3 minutes',
      'Organize your workspace',
    ];
    return challenges[Math.floor(Math.random() * challenges.length)];
  };

  const getPersonalizedMessage = () => {
    const { overallSentiment, progressScore } = analysis;

    if (overallSentiment === 'positive' && progressScore > 70) {
      return `${userProfile.name}, you're absolutely crushing it! Your positive energy and consistent progress are inspiring. Keep this momentum going!`;
    } else if (overallSentiment === 'positive') {
      return `${userProfile.name}, your positive mindset is your superpower! Let's channel this energy into completing more of your goals.`;
    } else if (overallSentiment === 'neutral') {
      return `${userProfile.name}, you're doing well and making steady progress. Remember, consistency is key. Small steps lead to big changes!`;
    } else {
      return `${userProfile.name}, I sense you might be going through a tough time. Remember, this is temporary. You've overcome challenges before, and you'll overcome this too. I'm here to support you.`;
    }
  };

  const openBreathingExercise = () => {
    window.open('https://www.youtube.com/watch?v=tybOi4hjZFQ', '_blank');
  };

  const openMotivationalMusic = () => {
    const playlists = [
      'https://music.youtube.com/playlist?list=PLrqnJhqN7RQB-Gd3zUYBBe03lN3k1Kcf3',
      'https://www.youtube.com/watch?v=ZXsQAXx_ao0',
    ];
    window.open(playlists[Math.floor(Math.random() * playlists.length)], '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#868859] to-[#292F17] px-6 py-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Brain className="w-6 h-6 text-[#F1EC0B]" />
          </div>
          <div>
            <h1 className="text-white">AI Motivation Engine</h1>
            <p className="text-white/80 text-sm">Powered by NLP analysis</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* AI Analysis Card */}
        <div className="bg-gradient-to-br from-[#F1EC0B] to-[#E5E020] rounded-3xl p-6 shadow-xl">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-6 h-6 text-[#292F17]" />
            <h2 className="text-[#292F17]">AI Analysis</h2>
          </div>
          <p className="text-[#3C1B0F] leading-relaxed mb-4">
            {getPersonalizedMessage()}
          </p>
          <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl text-[#292F17] mb-1">
                  {analysis.overallSentiment === 'positive' ? '😊' : analysis.overallSentiment === 'neutral' ? '🙂' : '💪'}
                </div>
                <p className="text-[#3C1B0F] text-sm">Sentiment</p>
              </div>
              <div>
                <div className="text-2xl text-[#292F17] mb-1">{Math.round(analysis.moodScore)}%</div>
                <p className="text-[#3C1B0F] text-sm">Mood Score</p>
              </div>
              <div>
                <div className="text-2xl text-[#292F17] mb-1">{Math.round(analysis.progressScore)}%</div>
                <p className="text-[#3C1B0F] text-sm">Progress</p>
              </div>
            </div>
          </div>
        </div>

        {/* Micro Challenge */}
        <div className="bg-card rounded-2xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-6 h-6 text-primary" />
            <h3 className="text-card-foreground">Today's Micro-Challenge</h3>
          </div>
          <div className="bg-secondary/50 rounded-xl p-4 mb-4">
            <p className="text-card-foreground text-center text-lg">{getMicroChallenge()}</p>
          </div>
          <p className="text-muted-foreground text-sm text-center">
            Small actions lead to big transformations. Complete this challenge to build momentum!
          </p>
        </div>

        {/* Gender-Specific Insight */}
        {userProfile.gender === 'female' && (
          <div className="bg-card rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <Heart className="w-6 h-6 text-[#7E2625]" />
              <h3 className="text-card-foreground">Cycle-Aware Coaching</h3>
            </div>
            <p className="text-muted-foreground">
              Based on your cycle tracking, we're providing personalized motivation that aligns with your natural energy levels. Check the Cycle Tracker for phase-specific recommendations.
            </p>
          </div>
        )}

        {/* Recommendations */}
        <div className="bg-card rounded-2xl p-6 shadow-lg">
          <h3 className="text-card-foreground mb-4">AI Recommendations</h3>
          <div className="space-y-3">
            {analysis.overallSentiment === 'negative' && (
              <div className="flex items-start gap-3 p-4 bg-[#7E2625]/10 rounded-xl">
                <span className="text-2xl">💚</span>
                <div className="flex-1">
                  <p className="text-card-foreground mb-1">Practice Self-Care</p>
                  <p className="text-muted-foreground text-sm">
                    Your recent mood suggests you need extra care. Take time for rest and activities that bring you joy.
                  </p>
                </div>
              </div>
            )}

            {analysis.progressScore < 50 && (
              <div className="flex items-start gap-3 p-4 bg-[#868859]/10 rounded-xl">
                <span className="text-2xl">🎯</span>
                <div className="flex-1">
                  <p className="text-card-foreground mb-1">Break Tasks Down</p>
                  <p className="text-muted-foreground text-sm">
                    Your progress could use a boost. Try breaking larger tasks into smaller, achievable steps.
                  </p>
                </div>
              </div>
            )}

            {userProfile.streak < 3 && (
              <div className="flex items-start gap-3 p-4 bg-[#F1EC0B]/10 rounded-xl">
                <span className="text-2xl">🔥</span>
                <div className="flex-1">
                  <p className="text-card-foreground mb-1">Build Your Streak</p>
                  <p className="text-muted-foreground text-sm">
                    Consistency creates transformation. Complete at least one task daily to build your streak!
                  </p>
                </div>
              </div>
            )}

            {analysis.overallSentiment === 'positive' && analysis.progressScore > 70 && (
              <div className="flex items-start gap-3 p-4 bg-[#868859]/10 rounded-xl">
                <span className="text-2xl">🚀</span>
                <div className="flex-1">
                  <p className="text-card-foreground mb-1">Level Up Your Goals</p>
                  <p className="text-muted-foreground text-sm">
                    You're doing amazing! Consider setting more ambitious goals to challenge yourself further.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={openBreathingExercise}
            className="w-full bg-gradient-to-r from-[#868859] to-[#292F17] text-white rounded-2xl py-4 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
          >
            <Heart className="w-5 h-5" />
            <span>Guided Breathing Exercise</span>
          </button>

          <button
            onClick={openMotivationalMusic}
            className="w-full bg-gradient-to-r from-[#7E2625] to-[#9B2F2D] text-white rounded-2xl py-4 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
          >
            <Music className="w-5 h-5" />
            <span>Motivational Music</span>
          </button>
        </div>

        {/* Insights */}
        <div className="bg-card rounded-2xl p-6 shadow-lg">
          <h3 className="text-card-foreground mb-4">How AI Analyzes You</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Brain className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-card-foreground">Sentiment Analysis</p>
                <p className="text-muted-foreground text-sm">We analyze the emotional tone of your mood logs and journal entries</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-card-foreground">Progress Tracking</p>
                <p className="text-muted-foreground text-sm">We monitor your task completion and goal achievement rates</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Target className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-card-foreground">Intent Recognition</p>
                <p className="text-muted-foreground text-sm">We understand your goals and provide contextual motivation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

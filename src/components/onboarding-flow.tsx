import { useState } from 'react';
import { Sprout, Target, User, Heart, Briefcase, BookOpen, DollarSign, Brain } from 'lucide-react';
import { UserProfile } from '../App';

interface OnboardingFlowProps {
  onComplete: (profile: UserProfile) => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('other');
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  const goals = [
    { id: 'study', label: 'Study & Learning', icon: BookOpen },
    { id: 'career', label: 'Career Growth', icon: Briefcase },
    { id: 'fitness', label: 'Health & Fitness', icon: Heart },
    { id: 'mental', label: 'Mental Health', icon: Brain },
    { id: 'lifestyle', label: 'Lifestyle', icon: Sprout },
    { id: 'finance', label: 'Financial Goals', icon: DollarSign },
  ];

  const toggleGoal = (goalId: string) => {
    setSelectedGoals(prev =>
      prev.includes(goalId) ? prev.filter(g => g !== goalId) : [...prev, goalId]
    );
  };

  const handleComplete = () => {
    const profile: UserProfile = {
      name,
      gender,
      goals: selectedGoals,
      cycleTrackingEnabled: gender === 'female',
      coins: 0,
      streak: 0,
      avatarMood: 'happy',
    };
    onComplete(profile);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#868859] via-[#A8AA8A] to-[#292F17] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {step === 0 && (
          <div className="bg-card rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-[#F1EC0B] rounded-full mb-4">
                <Sprout className="w-10 h-10 text-[#292F17]" />
              </div>
              <h1 className="text-card-foreground mb-2">Welcome to MotivaMind</h1>
              <p className="text-muted-foreground">Your AI-powered personal motivation coach</p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-secondary/50 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Brain className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-card-foreground mb-1">AI Coach</h3>
                    <p className="text-muted-foreground">Get personalized motivation powered by NLP</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-secondary/50 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-card-foreground mb-1">Mood Tracking</h3>
                    <p className="text-muted-foreground">Track your emotional journey</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-secondary/50 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-card-foreground mb-1">Goal Achievement</h3>
                    <p className="text-muted-foreground">Set and crush your goals</p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep(1)}
              className="w-full mt-8 py-4 bg-[#7E2625] text-white rounded-2xl hover:bg-[#6A201F] transition-all shadow-lg"
            >
              Get Started
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="bg-card rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
                <User className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="text-card-foreground mb-2">Let's get to know you</h2>
              <p className="text-muted-foreground">Help us personalize your experience</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-card-foreground mb-2">What's your name?</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-4 rounded-2xl border-2 border-border bg-input-background focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-card-foreground mb-3">Select your gender</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setGender('male')}
                    className={`py-4 rounded-2xl border-2 transition-all ${
                      gender === 'male'
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border bg-input-background text-card-foreground'
                    }`}
                  >
                    Male
                  </button>
                  <button
                    onClick={() => setGender('female')}
                    className={`py-4 rounded-2xl border-2 transition-all ${
                      gender === 'female'
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border bg-input-background text-card-foreground'
                    }`}
                  >
                    Female
                  </button>
                  <button
                    onClick={() => setGender('other')}
                    className={`py-4 rounded-2xl border-2 transition-all ${
                      gender === 'other'
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border bg-input-background text-card-foreground'
                    }`}
                  >
                    Other
                  </button>
                </div>
                {gender === 'female' && (
                  <div className="mt-4 p-4 bg-secondary/50 rounded-2xl">
                    <p className="text-muted-foreground">✨ Cycle tracking will be enabled for personalized mood predictions</p>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!name.trim()}
              className="w-full mt-8 py-4 bg-[#7E2625] text-white rounded-2xl hover:bg-[#6A201F] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="bg-card rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
                <Target className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="text-card-foreground mb-2">Choose your focus areas</h2>
              <p className="text-muted-foreground">Select all that apply</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {goals.map((goal) => {
                const Icon = goal.icon;
                const isSelected = selectedGoals.includes(goal.id);
                return (
                  <button
                    key={goal.id}
                    onClick={() => toggleGoal(goal.id)}
                    className={`p-6 rounded-2xl border-2 transition-all ${
                      isSelected
                        ? 'bg-primary text-primary-foreground border-primary shadow-lg'
                        : 'border-border bg-input-background text-card-foreground hover:border-primary/50'
                    }`}
                  >
                    <Icon className={`w-8 h-8 mx-auto mb-2 ${isSelected ? 'text-primary-foreground' : 'text-primary'}`} />
                    <p className="text-sm">{goal.label}</p>
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleComplete}
              disabled={selectedGoals.length === 0}
              className="w-full py-4 bg-[#7E2625] text-white rounded-2xl hover:bg-[#6A201F] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Start Your Journey
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

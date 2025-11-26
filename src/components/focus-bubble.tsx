import { useState, useEffect } from 'react';
import { Timer, Play, Pause, RotateCcw, Music } from 'lucide-react';

export function FocusBubble() {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [sessionType, setSessionType] = useState<'focus' | 'short' | 'long'>('focus');

  const durations = {
    focus: 25 * 60,
    short: 5 * 60,
    long: 15 * 60,
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      // Play completion sound or notification
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(durations[sessionType]);
  };

  const changeSession = (type: typeof sessionType) => {
    setSessionType(type);
    setTimeLeft(durations[type]);
    setIsRunning(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((durations[sessionType] - timeLeft) / durations[sessionType]) * 100;

  const openFocusMusic = () => {
    const focusPlaylists = [
      'https://music.youtube.com/watch?v=jfKfPfyJRdk', // Lofi
      'https://www.youtube.com/watch?v=5qap5aO4i9A', // Focus music
      'https://www.youtube.com/watch?v=lTRiuFIWV54', // Study music
    ];
    window.open(focusPlaylists[Math.floor(Math.random() * focusPlaylists.length)], '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#292F17] via-[#3C1B0F] to-[#292F17] flex flex-col items-center justify-center p-6">
      {/* Session Type Selector */}
      <div className="w-full max-w-md mb-8">
        <div className="flex gap-2 bg-white/10 backdrop-blur-sm rounded-2xl p-2">
          <button
            onClick={() => changeSession('focus')}
            className={`flex-1 py-3 rounded-xl transition-all ${
              sessionType === 'focus' ? 'bg-[#F1EC0B] text-[#292F17]' : 'text-white/60'
            }`}
          >
            Focus (25m)
          </button>
          <button
            onClick={() => changeSession('short')}
            className={`flex-1 py-3 rounded-xl transition-all ${
              sessionType === 'short' ? 'bg-[#F1EC0B] text-[#292F17]' : 'text-white/60'
            }`}
          >
            Short (5m)
          </button>
          <button
            onClick={() => changeSession('long')}
            className={`flex-1 py-3 rounded-xl transition-all ${
              sessionType === 'long' ? 'bg-[#F1EC0B] text-[#292F17]' : 'text-white/60'
            }`}
          >
            Long (15m)
          </button>
        </div>
      </div>

      {/* Timer Circle */}
      <div className="relative mb-12">
        <svg className="transform -rotate-90" width="300" height="300">
          <circle
            cx="150"
            cy="150"
            r="140"
            stroke="rgba(241, 236, 11, 0.2)"
            strokeWidth="12"
            fill="none"
          />
          <circle
            cx="150"
            cy="150"
            r="140"
            stroke="#F1EC0B"
            strokeWidth="12"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 140}`}
            strokeDashoffset={`${2 * Math.PI * 140 * (1 - progress / 100)}`}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Timer className="w-12 h-12 text-[#F1EC0B] mb-4" />
          <p className="text-white text-6xl mb-2">{formatTime(timeLeft)}</p>
          <p className="text-white/60">Stay focused</p>
        </div>
      </div>

      {/* Controls */}
      <div className="w-full max-w-md space-y-4">
        <div className="flex gap-4 justify-center">
          <button
            onClick={toggleTimer}
            className="w-20 h-20 bg-[#F1EC0B] rounded-full flex items-center justify-center hover:bg-[#E5E020] transition-all shadow-xl"
          >
            {isRunning ? (
              <Pause className="w-8 h-8 text-[#292F17]" fill="currentColor" />
            ) : (
              <Play className="w-8 h-8 text-[#292F17] ml-1" fill="currentColor" />
            )}
          </button>
          <button
            onClick={resetTimer}
            className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <RotateCcw className="w-7 h-7 text-white" />
          </button>
        </div>

        <button
          onClick={openFocusMusic}
          className="w-full bg-gradient-to-r from-[#7E2625] to-[#9B2F2D] text-white rounded-2xl py-4 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
        >
          <Music className="w-5 h-5" />
          <span>Play Focus Music</span>
        </button>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
          <p className="text-white/80 text-sm leading-relaxed">
            Deep focus mode helps you concentrate without distractions. Use this time to work on your most important tasks.
          </p>
        </div>
      </div>

      {/* Tips */}
      <div className="w-full max-w-md mt-8 grid grid-cols-2 gap-3">
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4">
          <p className="text-[#F1EC0B] text-2xl mb-2">📱</p>
          <p className="text-white/60 text-sm">Silence notifications</p>
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4">
          <p className="text-[#F1EC0B] text-2xl mb-2">💧</p>
          <p className="text-white/60 text-sm">Stay hydrated</p>
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4">
          <p className="text-[#F1EC0B] text-2xl mb-2">🎯</p>
          <p className="text-white/60 text-sm">Single-task only</p>
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4">
          <p className="text-[#F1EC0B] text-2xl mb-2">🧘</p>
          <p className="text-white/60 text-sm">Take breaks</p>
        </div>
      </div>
    </div>
  );
}

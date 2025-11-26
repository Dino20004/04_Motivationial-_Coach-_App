import { UserProfile } from '../App';
import { Sparkles, ShoppingBag, Award, TrendingUp } from 'lucide-react';
import { useState } from 'react';

interface AvatarEvolutionProps {
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
}

interface Outfit {
  id: string;
  name: string;
  emoji: string;
  cost: number;
  owned: boolean;
}

export function AvatarEvolution({ userProfile, setUserProfile }: AvatarEvolutionProps) {
  const [ownedOutfits, setOwnedOutfits] = useState<string[]>(() => {
    const saved = localStorage.getItem('owned_outfits');
    return saved ? JSON.parse(saved) : ['default'];
  });

  const avatarEmojis = {
    happy: '😊',
    excited: '🤩',
    tired: '😴',
    neutral: '🙂',
  };

  const outfits: Outfit[] = [
    { id: 'default', name: 'Default', emoji: '👕', cost: 0, owned: true },
    { id: 'casual', name: 'Casual Cool', emoji: '👔', cost: 50, owned: ownedOutfits.includes('casual') },
    { id: 'sporty', name: 'Sporty', emoji: '⚽', cost: 75, owned: ownedOutfits.includes('sporty') },
    { id: 'professional', name: 'Professional', emoji: '💼', cost: 100, owned: ownedOutfits.includes('professional') },
    { id: 'champion', name: 'Champion', emoji: '🏆', cost: 150, owned: ownedOutfits.includes('champion') },
    { id: 'royal', name: 'Royal', emoji: '👑', cost: 200, owned: ownedOutfits.includes('royal') },
    { id: 'ninja', name: 'Ninja', emoji: '🥷', cost: 250, owned: ownedOutfits.includes('ninja') },
    { id: 'superhero', name: 'Superhero', emoji: '🦸', cost: 300, owned: ownedOutfits.includes('superhero') },
  ];

  const purchaseOutfit = (outfit: Outfit) => {
    if (userProfile.coins >= outfit.cost && !outfit.owned) {
      const updatedProfile = {
        ...userProfile,
        coins: userProfile.coins - outfit.cost,
      };
      const updatedOutfits = [...ownedOutfits, outfit.id];
      
      setUserProfile(updatedProfile);
      setOwnedOutfits(updatedOutfits);
      localStorage.setItem('motivamind_profile', JSON.stringify(updatedProfile));
      localStorage.setItem('owned_outfits', JSON.stringify(updatedOutfits));
    }
  };

  const getMoodDescription = () => {
    const descriptions = {
      happy: 'Your buddy is happy! Keep up the great work maintaining your habits.',
      excited: 'Your buddy is super excited! You\'re on an amazing streak!',
      tired: 'Your buddy needs some rest. Maybe take a break and come back refreshed.',
      neutral: 'Your buddy is doing okay. Complete more tasks to boost their mood!',
    };
    return descriptions[userProfile.avatarMood];
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#868859] to-[#292F17] px-6 py-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-[#F1EC0B]" />
          </div>
          <div>
            <h1 className="text-white">Your Buddy</h1>
            <p className="text-white/80 text-sm">Avatar Evolution</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Current Avatar */}
        <div className="bg-gradient-to-br from-[#F1EC0B] to-[#E5E020] rounded-3xl p-8 mb-6 text-center shadow-xl">
          <div className="text-9xl mb-4">{avatarEmojis[userProfile.avatarMood]}</div>
          <h2 className="text-[#292F17] mb-2">Feeling {userProfile.avatarMood}!</h2>
          <p className="text-[#3C1B0F]">{getMoodDescription()}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card rounded-2xl p-4 text-center shadow-lg">
            <Award className="w-8 h-8 text-[#F1EC0B] mx-auto mb-2" />
            <p className="text-card-foreground">{userProfile.coins}</p>
            <p className="text-muted-foreground text-sm">Coins</p>
          </div>
          <div className="bg-card rounded-2xl p-4 text-center shadow-lg">
            <TrendingUp className="w-8 h-8 text-[#868859] mx-auto mb-2" />
            <p className="text-card-foreground">{userProfile.streak}</p>
            <p className="text-muted-foreground text-sm">Day Streak</p>
          </div>
          <div className="bg-card rounded-2xl p-4 text-center shadow-lg">
            <ShoppingBag className="w-8 h-8 text-[#7E2625] mx-auto mb-2" />
            <p className="text-card-foreground">{ownedOutfits.length}</p>
            <p className="text-muted-foreground text-sm">Outfits</p>
          </div>
        </div>

        {/* How Avatar Mood Works */}
        <div className="bg-card rounded-2xl p-5 mb-6 shadow-lg">
          <h3 className="text-card-foreground mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            How Your Buddy Feels
          </h3>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🤩</span>
              <p className="text-muted-foreground text-sm">Excited when you're on a streak (3+ days)</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">😊</span>
              <p className="text-muted-foreground text-sm">Happy when completing tasks regularly</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🙂</span>
              <p className="text-muted-foreground text-sm">Neutral with normal activity</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">😴</span>
              <p className="text-muted-foreground text-sm">Tired when tasks are incomplete</p>
            </div>
          </div>
        </div>

        {/* Outfit Shop */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <ShoppingBag className="w-6 h-6 text-primary" />
            <h3 className="text-foreground">Outfit Shop</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {outfits.map((outfit) => (
              <div
                key={outfit.id}
                className={`bg-card rounded-2xl p-5 text-center shadow-lg ${
                  outfit.owned ? 'border-2 border-[#868859]' : ''
                }`}
              >
                <div className="text-5xl mb-3">{outfit.emoji}</div>
                <p className="text-card-foreground mb-1">{outfit.name}</p>
                {outfit.owned ? (
                  <div className="bg-[#868859] text-white px-3 py-2 rounded-xl text-sm">
                    Owned ✓
                  </div>
                ) : (
                  <button
                    onClick={() => purchaseOutfit(outfit)}
                    disabled={userProfile.coins < outfit.cost}
                    className={`w-full px-3 py-2 rounded-xl text-sm transition-all ${
                      userProfile.coins >= outfit.cost
                        ? 'bg-[#7E2625] text-white hover:bg-[#6A201F]'
                        : 'bg-muted text-muted-foreground cursor-not-allowed'
                    }`}
                  >
                    {outfit.cost} coins
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Earn More Coins */}
        <div className="mt-6 bg-gradient-to-r from-[#7E2625] to-[#9B2F2D] rounded-2xl p-5 shadow-lg">
          <h3 className="text-white mb-3">Earn More Coins</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-white/90 text-sm">
              <span>• Complete a task</span>
              <span className="text-[#F1EC0B]">+10 coins</span>
            </div>
            <div className="flex items-center justify-between text-white/90 text-sm">
              <span>• Add a new task</span>
              <span className="text-[#F1EC0B]">+5 coins</span>
            </div>
            <div className="flex items-center justify-between text-white/90 text-sm">
              <span>• Maintain streak</span>
              <span className="text-[#F1EC0B]">+15 coins/day</span>
            </div>
            <div className="flex items-center justify-between text-white/90 text-sm">
              <span>• Complete a goal</span>
              <span className="text-[#F1EC0B]">+50 coins</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

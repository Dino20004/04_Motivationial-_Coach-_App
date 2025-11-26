import { useState } from 'react';
import { TrendingUp, Play, ExternalLink, BookOpen } from 'lucide-react';

interface Story {
  id: string;
  person: string;
  from: string;
  to: string;
  story: string;
  key_lessons: string[];
  youtube_link?: string;
  image_emoji: string;
}

const SUCCESS_STORIES: Story[] = [
  {
    id: '1',
    person: 'J.K. Rowling',
    from: 'Living on welfare, single mother, rejected 12 times',
    to: 'Billionaire author of Harry Potter series',
    story: 'Before publishing Harry Potter, J.K. Rowling was clinically depressed, divorced, on government aid, and could barely afford to feed her daughter. She was rejected by 12 publishers. But she never gave up on her dream.',
    key_lessons: [
      'Persistence beats talent',
      'Your current situation is not your final destination',
      'Every rejection is redirection',
      'Believe in your vision even when nobody else does'
    ],
    youtube_link: 'https://www.youtube.com/watch?v=wHGqp8lz36c',
    image_emoji: '📚'
  },
  {
    id: '2',
    person: 'Oprah Winfrey',
    from: 'Born into poverty, abused as a child, fired from her first TV job',
    to: 'Billionaire media mogul and philanthropist',
    story: 'Oprah was born to a teenage single mother, lived in extreme poverty, was sexually abused as a child, and was told she was "unfit for television." She turned pain into purpose and became one of the most influential people in the world.',
    key_lessons: [
      'Your past does not define your future',
      'Turn pain into power',
      'Excellence is the best revenge',
      'Help others while climbing'
    ],
    youtube_link: 'https://www.youtube.com/watch?v=6DR7RYq1IPk',
    image_emoji: '👑'
  },
  {
    id: '3',
    person: 'Elon Musk',
    from: 'Bullied as a child, multiple failed ventures, nearly bankrupt',
    to: 'CEO of Tesla & SpaceX, revolutionizing transportation',
    story: 'Elon Musk was severely bullied as a child, lost his first company, faced near bankruptcy with Tesla and SpaceX in 2008, sleeping in the office and borrowing money for rent. He risked everything and nearly lost it all multiple times.',
    key_lessons: [
      'Take calculated risks',
      'Think bigger than anyone else',
      'Failure is part of innovation',
      'Never give up on your mission'
    ],
    youtube_link: 'https://www.youtube.com/watch?v=zSLp_CXtyQw',
    image_emoji: '🚀'
  },
  {
    id: '4',
    person: 'Colonel Sanders (KFC)',
    from: 'Rejected 1,009 times, broke at 65',
    to: 'Founded KFC, sold for $2 million',
    story: 'Colonel Sanders was broke at 65 when he decided to franchise his chicken recipe. He was rejected 1,009 times before someone said yes. He proved that it\'s never too late to start.',
    key_lessons: [
      'Age is just a number',
      'Every "no" brings you closer to "yes"',
      'Start where you are',
      'Your best years might be ahead'
    ],
    youtube_link: 'https://www.youtube.com/watch?v=wJ91P_jiZos',
    image_emoji: '🍗'
  },
  {
    id: '5',
    person: 'Steve Jobs',
    from: 'Fired from Apple, the company he founded',
    to: 'Returned to make Apple the most valuable company',
    story: 'Steve Jobs was fired from Apple in 1985, the very company he created. He later said getting fired from Apple was the best thing that could have ever happened to him. He returned and transformed Apple into the world\'s most valuable brand.',
    key_lessons: [
      'Setbacks are setups for comebacks',
      'Stay hungry, stay foolish',
      'Sometimes losing everything is liberating',
      'Innovation requires thinking different'
    ],
    youtube_link: 'https://www.youtube.com/watch?v=UF8uR6Z6KLc',
    image_emoji: '🍎'
  },
  {
    id: '6',
    person: 'Sylvester Stallone',
    from: 'Homeless, sleeping in bus stations, sold his dog for $25',
    to: 'Hollywood icon, Rocky & Rambo star',
    story: 'Sylvester Stallone was so broke he had to sell his beloved dog for $25 because he couldn\'t afford to feed it. He wrote Rocky in 3 days, refused $300,000 offers unless he could star in it, and became a legend.',
    key_lessons: [
      'Bet on yourself',
      'Never compromise on your dreams',
      'Sacrifice in the short term for long-term success',
      'Write your own story'
    ],
    youtube_link: 'https://www.youtube.com/watch?v=mk82j1jQw_8',
    image_emoji: '🥊'
  },
  {
    id: '7',
    person: 'Jim Carrey',
    from: 'Family lived in a van, worked as a janitor at 15',
    to: 'Highest-paid actor, $20 million per film',
    story: 'Jim Carrey\'s family was so poor they lived in a van. At 15, he had to drop out of school to work as a janitor. Before making it big, he wrote himself a check for $10 million for "acting services rendered" and kept it in his wallet for motivation.',
    key_lessons: [
      'Visualize your success',
      'Humor can heal pain',
      'Dream big and write it down',
      'Your circumstances are temporary'
    ],
    youtube_link: 'https://www.youtube.com/watch?v=V80-gPkpH6M',
    image_emoji: '😂'
  },
  {
    id: '8',
    person: 'Dwayne "The Rock" Johnson',
    from: '$7 in pocket, depression, cut from football',
    to: 'Hollywood superstar, entrepreneur, inspiration',
    story: 'The Rock had only $7 in his pocket when his football dreams ended. He battled depression but channeled it into becoming the most electrifying wrestler, then transitioned to become Hollywood\'s highest-paid actor.',
    key_lessons: [
      'Turn setbacks into fuel',
      'Outwork everyone',
      'Be relentlessly positive',
      'Adapt and reinvent yourself'
    ],
    youtube_link: 'https://www.youtube.com/watch?v=5GNvZRAKSsk',
    image_emoji: '💪'
  }
];

export function SuccessStories() {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#7E2625] to-[#9B2F2D] px-6 py-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-[#F1EC0B]" />
          </div>
          <div>
            <h1 className="text-white">Success Stories</h1>
            <p className="text-white/80 text-sm">From broken to brilliant</p>
          </div>
        </div>
        <p className="text-white/90">
          These people turned their darkest moments into their greatest triumphs. If they can do it, so can you.
        </p>
      </div>

      <div className="px-6 py-6">
        {!selectedStory ? (
          <div className="space-y-4">
            {SUCCESS_STORIES.map((story) => (
              <button
                key={story.id}
                onClick={() => setSelectedStory(story)}
                className="w-full bg-card rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all text-left"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{story.image_emoji}</div>
                  <div className="flex-1">
                    <h3 className="text-card-foreground mb-2">{story.person}</h3>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <span className="text-destructive">❌</span>
                        <p className="text-muted-foreground text-sm">{story.from}</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-[#868859]">✅</span>
                        <p className="text-[#868859] text-sm">{story.to}</p>
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-5 h-5 text-muted flex-shrink-0" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            <button
              onClick={() => setSelectedStory(null)}
              className="text-primary hover:underline flex items-center gap-2"
            >
              ← Back to all stories
            </button>

            <div className="bg-card rounded-2xl p-6 shadow-lg">
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{selectedStory.image_emoji}</div>
                <h2 className="text-card-foreground mb-2">{selectedStory.person}</h2>
              </div>

              <div className="space-y-4 mb-6">
                <div className="bg-destructive/10 border-l-4 border-destructive rounded-r-xl p-4">
                  <p className="text-destructive mb-1">The Struggle</p>
                  <p className="text-card-foreground">{selectedStory.from}</p>
                </div>

                <div className="bg-[#868859]/10 border-l-4 border-[#868859] rounded-r-xl p-4">
                  <p className="text-[#868859] mb-1">The Triumph</p>
                  <p className="text-card-foreground">{selectedStory.to}</p>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <h3 className="text-card-foreground">The Story</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">{selectedStory.story}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-card-foreground mb-3">Key Lessons</h3>
                <div className="space-y-2">
                  {selectedStory.key_lessons.map((lesson, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-secondary/50 rounded-xl">
                      <span className="text-[#F1EC0B] text-xl flex-shrink-0">💡</span>
                      <p className="text-card-foreground">{lesson}</p>
                    </div>
                  ))}
                </div>
              </div>

              {selectedStory.youtube_link && (
                <button
                  onClick={() => window.open(selectedStory.youtube_link, '_blank')}
                  className="w-full bg-gradient-to-r from-[#7E2625] to-[#9B2F2D] text-white rounded-2xl py-4 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
                >
                  <Play className="w-5 h-5" fill="currentColor" />
                  <span>Watch Motivational Video</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

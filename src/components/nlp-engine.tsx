// Natural Language Processing Engine for Motivational Coach

import { UserProfile } from '../App';

export interface MessageAnalysis {
  sentiment: 'positive' | 'neutral' | 'negative';
  emotions: string[];
  keywords: string[];
  intent: 'greeting' | 'goal_setting' | 'struggle' | 'success' | 'question' | 'general';
  confidence: number;
}

// Sentiment and emotion keywords
const POSITIVE_WORDS = [
  'happy', 'good', 'great', 'excellent', 'wonderful', 'amazing', 'fantastic',
  'excited', 'grateful', 'thankful', 'accomplished', 'proud', 'success',
  'better', 'improved', 'progress', 'motivated', 'confident', 'love', 'blessed'
];

const NEGATIVE_WORDS = [
  'sad', 'bad', 'terrible', 'awful', 'depressed', 'anxious', 'worried',
  'stressed', 'overwhelmed', 'difficult', 'hard', 'struggling', 'failed',
  'failure', 'stuck', 'lost', 'confused', 'tired', 'exhausted', 'frustrated'
];

const EMOTION_KEYWORDS = {
  joy: ['happy', 'joyful', 'excited', 'cheerful', 'delighted', 'thrilled'],
  sadness: ['sad', 'down', 'depressed', 'unhappy', 'miserable'],
  anxiety: ['anxious', 'worried', 'nervous', 'stressed', 'overwhelmed'],
  anger: ['angry', 'frustrated', 'annoyed', 'irritated', 'mad'],
  confidence: ['confident', 'strong', 'capable', 'powerful', 'ready'],
  gratitude: ['grateful', 'thankful', 'blessed', 'appreciate'],
};

const GOAL_KEYWORDS = ['want to', 'need to', 'goal', 'achieve', 'accomplish', 'plan to', 'working on', 'trying to'];
const STRUGGLE_KEYWORDS = ['struggling', 'difficult', 'hard', 'can\'t', 'unable', 'stuck', 'help', 'problem'];
const SUCCESS_KEYWORDS = ['achieved', 'accomplished', 'succeeded', 'completed', 'finished', 'done', 'won'];
const GREETING_KEYWORDS = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'];

export function analyzeMessage(message: string): MessageAnalysis {
  const lowerMessage = message.toLowerCase();
  const words = lowerMessage.split(/\s+/);

  // Sentiment Analysis
  const positiveCount = POSITIVE_WORDS.filter(word => lowerMessage.includes(word)).length;
  const negativeCount = NEGATIVE_WORDS.filter(word => lowerMessage.includes(word)).length;
  
  let sentiment: 'positive' | 'neutral' | 'negative' = 'neutral';
  if (positiveCount > negativeCount) sentiment = 'positive';
  else if (negativeCount > positiveCount) sentiment = 'negative';

  // Emotion Detection
  const emotions: string[] = [];
  for (const [emotion, keywords] of Object.entries(EMOTION_KEYWORDS)) {
    if (keywords.some(keyword => lowerMessage.includes(keyword))) {
      emotions.push(emotion);
    }
  }

  // Intent Classification
  let intent: MessageAnalysis['intent'] = 'general';
  if (GREETING_KEYWORDS.some(word => lowerMessage.includes(word))) {
    intent = 'greeting';
  } else if (GOAL_KEYWORDS.some(phrase => lowerMessage.includes(phrase))) {
    intent = 'goal_setting';
  } else if (STRUGGLE_KEYWORDS.some(word => lowerMessage.includes(word))) {
    intent = 'struggle';
  } else if (SUCCESS_KEYWORDS.some(word => lowerMessage.includes(word))) {
    intent = 'success';
  } else if (lowerMessage.includes('?')) {
    intent = 'question';
  }

  // Extract keywords (nouns and important words)
  const keywords = words.filter(word => word.length > 4);

  const confidence = Math.min(0.95, 0.6 + (positiveCount + negativeCount) * 0.1);

  return {
    sentiment,
    emotions,
    keywords,
    intent,
    confidence,
  };
}

export function generateResponse(userMessage: string, analysis: MessageAnalysis): string {
  const responses: { [key: string]: string[] } = {
    greeting_positive: [
      "Hello! It's wonderful to hear from you! How can I support you today?",
      "Hi there! I'm so glad you're here. What's on your mind?",
      "Hey! Great to see you. What would you like to work on today?",
    ],
    greeting_neutral: [
      "Hello! I'm here to help you become your best self. What's going on?",
      "Hi! Thanks for reaching out. How can I support you today?",
      "Hey there! I'm ready to help. What would you like to talk about?",
    ],
    greeting_negative: [
      "Hi, I'm here for you. It takes courage to reach out. What's troubling you?",
      "Hello. I can sense you might be going through something difficult. I'm here to listen and support you.",
      "Hey, I'm glad you're here. Sometimes talking helps. What's on your mind?",
    ],
    goal_setting: [
      "That's an excellent goal! Setting clear intentions is the first step to achievement. What specific actions can you take this week to move toward this goal?",
      "I love your ambition! Let's break this down into smaller, manageable steps. What's one thing you could do today to get started?",
      "Setting goals shows great self-awareness. What obstacles do you anticipate, and how can we prepare for them?",
    ],
    struggle_negative: [
      "I hear you, and I want you to know that struggling doesn't mean failing. Every challenge is an opportunity to grow stronger. What's one small step you could take right now?",
      "It's okay to feel overwhelmed sometimes. You're doing better than you think. Let's focus on what you CAN control. What's one thing within your power right now?",
      "Remember, the fact that you're here trying means you haven't given up. That's strength. What support do you need to move forward?",
    ],
    struggle_neutral: [
      "Challenges are part of growth. What specifically is making this difficult for you? Let's problem-solve together.",
      "I understand this is tough. What resources or support could help you overcome this obstacle?",
      "Every expert was once a beginner who didn't give up. What have you learned from this challenge so far?",
    ],
    success: [
      "That's absolutely amazing! You should be incredibly proud of yourself. This success is a result of your hard work and dedication!",
      "Congratulations! This is a huge achievement. Take a moment to really celebrate this win. What did you learn about yourself through this accomplishment?",
      "Wow! You did it! This proves what you're capable of. How does this success inspire your next goal?",
    ],
    positive: [
      "Your positive energy is wonderful! Keep nurturing this mindset. What's bringing you joy today?",
      "I can feel your positivity! This is the energy that creates great things. How can you channel this into your goals?",
      "That's fantastic! Positive moments like these are fuel for your journey. What are you grateful for right now?",
    ],
    negative: [
      "I acknowledge your feelings, and they're valid. Even in difficult times, you have the strength to move forward. What's one thing that could make today a little better?",
      "Tough days don't last, but tough people do. You've overcome challenges before, and you'll overcome this too. What has helped you in the past?",
      "I'm here with you through this. Remember, this feeling is temporary, but your resilience is permanent. What small comfort can you give yourself right now?",
    ],
    question: [
      "That's a great question! The answer often lies within you. What does your intuition tell you?",
      "Let's explore this together. What outcome are you hoping for?",
      "Asking questions shows wisdom. Based on your values and goals, what feels right to you?",
    ],
    general: [
      "Thank you for sharing that with me. How does this relate to your personal growth journey?",
      "I appreciate you opening up. What would you like to achieve or feel by the end of our conversation?",
      "Tell me more about what you're experiencing. I'm here to support you.",
    ],
  };

  // Determine response category
  let category = 'general';
  
  if (analysis.intent === 'greeting') {
    category = `greeting_${analysis.sentiment}`;
  } else if (analysis.intent === 'goal_setting') {
    category = 'goal_setting';
  } else if (analysis.intent === 'struggle') {
    category = analysis.sentiment === 'negative' ? 'struggle_negative' : 'struggle_neutral';
  } else if (analysis.intent === 'success') {
    category = 'success';
  } else if (analysis.intent === 'question') {
    category = 'question';
  } else if (analysis.sentiment === 'positive') {
    category = 'positive';
  } else if (analysis.sentiment === 'negative') {
    category = 'negative';
  }

  // Get random response from category
  const categoryResponses = responses[category] || responses.general;
  const response = categoryResponses[Math.floor(Math.random() * categoryResponses.length)];

  return response;
}

export function generateDailyMotivation(userProfile: UserProfile): string {
  const motivations = [
    `${userProfile.name}, today is a new opportunity to become the best version of yourself!`,
    `Your journey to success starts with today's actions. Let's make them count, ${userProfile.name}!`,
    `Every small step forward is progress. You're doing amazing, ${userProfile.name}!`,
    `${userProfile.name}, remember: consistency beats perfection. Keep going!`,
    `Your goals are within reach. Stay focused and trust the process, ${userProfile.name}!`,
    `Today is full of possibilities. Embrace them with confidence, ${userProfile.name}!`,
    `${userProfile.name}, your dedication is inspiring. Keep pushing forward!`,
    `Success is the sum of small efforts repeated daily. You've got this, ${userProfile.name}!`,
  ];
  
  const genderSpecific = {
    male: [
      'Strength comes from perseverance. Keep building your legacy!',
      'Champions are made in moments like these. Own your day!',
    ],
    female: [
      'You are powerful beyond measure. Embrace your strength today!',
      'Your resilience is your superpower. Shine bright today!',
    ],
    other: [
      'Your unique perspective makes the world better. Keep shining!',
      'Authenticity is your greatest strength. Be yourself today!',
    ],
  };

  const allMotivations = [...motivations, ...genderSpecific[userProfile.gender]];
  return allMotivations[Math.floor(Math.random() * allMotivations.length)];
}
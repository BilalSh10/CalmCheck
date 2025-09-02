"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  HiChat,
  HiX,
  HiPaperAirplane,
  HiLightBulb,
  HiHeart,
  HiSparkles,
} from "react-icons/hi";
import { MdPsychology } from "react-icons/md";

type Message = {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
  suggestions?: string[];
};

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! I'm your AI mental health companion. I'm here to provide support, coping strategies, and guidance. How are you feeling today?",
      sender: "ai",
      timestamp: new Date(),
      suggestions: ["I'm feeling anxious", "I need coping strategies", "I'm having a panic attack", "Just checking in"]
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = (userMessage: string): { text: string; suggestions?: string[] } => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Crisis detection
    if (lowerMessage.includes("suicide") || lowerMessage.includes("hurt myself") || lowerMessage.includes("end it all")) {
      return {
        text: "I'm really concerned about you. Please reach out for immediate help:\n\n• National Suicide Prevention Lifeline: 988\n• Crisis Text Line: Text HOME to 741741\n• Emergency Services: 911\n\nYou matter, and there are people who want to help you through this.",
        suggestions: ["I want to talk to someone", "Show me local resources", "Help me feel safer"]
      };
    }

    // Panic attack support
    if (lowerMessage.includes("panic") || lowerMessage.includes("can't breathe") || lowerMessage.includes("heart racing")) {
      return {
        text: "I understand you're having a panic attack. Let's work through this together:\n\n1. **Breathe slowly**: In for 4, hold for 4, out for 4\n2. **Ground yourself**: Name 5 things you can see\n3. **Remember**: This will pass, you are safe\n\nPanic attacks are scary but not dangerous. You're going to be okay.",
        suggestions: ["Guide me through breathing", "Help me ground myself", "Tell me it will pass", "I need more help"]
      };
    }

    // Anxiety support
    if (lowerMessage.includes("anxious") || lowerMessage.includes("worried") || lowerMessage.includes("stressed")) {
      return {
        text: "I hear that you're feeling anxious. That's a completely valid experience. Here are some immediate strategies that might help:\n\n• **5-4-3-2-1 grounding**: 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste\n• **Box breathing**: 4 counts in, hold 4, out 4, hold 4\n• **Gentle reminder**: This feeling is temporary\n\nWhat's contributing to your anxiety today?",
        suggestions: ["Work stress", "Social situations", "Health concerns", "General worry", "I don't know"]
      };
    }

    // Coping strategies request
    if (lowerMessage.includes("coping") || lowerMessage.includes("strategies") || lowerMessage.includes("techniques")) {
      return {
        text: "Here are some evidence-based coping strategies you can try:\n\n**Immediate relief:**\n• Progressive muscle relaxation\n• Cold water on face/wrists\n• Gentle movement or stretching\n\n**Longer-term:**\n• Regular exercise\n• Mindfulness meditation\n• Journaling\n• Consistent sleep schedule\n\nWhich type of strategy interests you most?",
        suggestions: ["Breathing exercises", "Physical techniques", "Mindfulness", "Lifestyle changes"]
      };
    }

    // Sleep issues
    if (lowerMessage.includes("sleep") || lowerMessage.includes("insomnia") || lowerMessage.includes("tired")) {
      return {
        text: "Sleep and anxiety are closely connected. Poor sleep can increase anxiety, and anxiety can disrupt sleep. Here are some tips:\n\n• **Sleep hygiene**: Same bedtime, cool room, no screens 1hr before bed\n• **Relaxation**: Try progressive muscle relaxation or gentle stretches\n• **Worry time**: Set aside 10 minutes earlier in the day to write down worries\n\nHow has your sleep been lately?",
        suggestions: ["Can't fall asleep", "Wake up anxious", "Racing thoughts", "Need a routine"]
      };
    }

    // General support responses
    const supportiveResponses = [
      {
        text: "Thank you for sharing that with me. It takes courage to reach out. What's been on your mind lately?",
        suggestions: ["I'm overwhelmed", "I need someone to listen", "I want to feel better", "Tell me about anxiety"]
      },
      {
        text: "I'm here to support you. Everyone's mental health journey is unique. What would be most helpful for you right now?",
        suggestions: ["Learn coping skills", "Understand my feelings", "Find professional help", "Just need support"]
      },
      {
        text: "It sounds like you're going through a challenging time. Remember that seeking support is a sign of strength. How can I best help you today?",
        suggestions: ["I'm feeling lost", "Need practical tips", "Want to understand anxiety", "Help me relax"]
      }
    ];

    return supportiveResponses[Math.floor(Math.random() * supportiveResponses.length)];
  };

  const handleSendMessage = async (text?: string) => {
    const messageText = text || inputText.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = generateAIResponse(messageText);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse.text,
        sender: "ai",
        timestamp: new Date(),
        suggestions: aiResponse.suggestions,
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg transition hover:bg-slate-800 hover:scale-105"
        aria-label="Open AI chat support"
      >
        <HiChat className="h-6 w-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex h-[500px] w-[350px] flex-col rounded-2xl border border-slate-200 bg-white shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white">
            <MdPsychology className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold">AI Support</p>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
              <p className="text-xs text-slate-500">Always here to help</p>
            </div>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="rounded-lg p-1 hover:bg-slate-100"
        >
          <HiX className="h-5 w-5 text-slate-500" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id}>
            <div
              className={`flex ${
                message.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                  message.sender === "user"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-800"
                }`}
              >
                <p className="whitespace-pre-line">{message.text}</p>
              </div>
            </div>
            
            {/* AI Suggestions */}
            {message.sender === "ai" && message.suggestions && (
              <div className="mt-2 flex flex-wrap gap-2">
                {message.suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs text-slate-700 hover:bg-slate-50 transition"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-100 rounded-2xl px-4 py-2">
              <div className="flex space-x-1">
                <div className="h-2 w-2 bg-slate-400 rounded-full animate-bounce"></div>
                <div className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-slate-200 p-4">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Type your message..."
            className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim()}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white transition hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <HiPaperAirplane className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 text-xs text-slate-500 text-center">
          AI support • Not a replacement for professional care
        </p>
      </div>
    </div>
  );
}

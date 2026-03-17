"use client";

import { useState, useEffect } from "react";

type TechNewsProps = {
  onRefresh?: () => void;
};

type NewsItem = {
  title: string;
  description?: string;
  category?: "trending" | "current" | "high-impact";
};

// Mock tech news headlines with descriptions
// Structured to support real API data later
const mockNewsItems: NewsItem[] = [
  {
    title: "New JavaScript Framework Promises 10x Faster Rendering",
    description: "Developers flock to new web technology promising native-like performance in the browser.",
    category: "trending",
  },
  {
    title: "OpenAI Unveils Advanced Code Generation Model",
    description: "The new AI model can debug complex codebases and write full microservices autonomously.",
    category: "high-impact",
  },
  {
    title: "Cybersecurity Vulnerability Discovered in Popular Open Source Library",
    description: "Millions of servers potentially at risk; emergency security patch released immediately.",
    category: "current",
  },
  {
    title: "AI Coding Assistants Boost Developer Productivity by 40%",
    description: "Recent study shows significant time savings in boilerplate code generation and testing.",
    category: "trending",
  },
  {
    title: "W3C Finalizes New Web Accessibility Standard",
    description: "Updated ARIA guidelines aim to make the modern web more inclusive for everyone.",
    category: "high-impact",
  },
  {
    title: "Cloud Computing Costs Drop as Serverless Competition Increases",
    description: "Major providers slash prices on lambda functions, storage, and edge compute instances.",
    category: "current",
  },
  {
    title: "The Rise of Rust in Systems Programming",
    description: "More companies adopt Rust for its memory safety guarantees and blazingly fast runtime.",
    category: "trending",
  },
  {
    title: "WebAssembly Gains Traction for High-Performance Browser Apps",
    description: "Wasm usage skyrockets as developers build complex video editors and games for the web.",
    category: "current",
  },
  {
    title: "Python Continues Reign as Top Data Science Language",
    description: "Despite challenges, Python remains the unchallenged king of machine learning and data analytics.",
    category: "trending",
  },
  {
    title: "Git 3.0 Announced with Revolutionary Merge Algorithm",
    description: "The upcoming release promises to solve merge conflicts automatically using abstract syntax trees.",
    category: "high-impact",
  },
  {
    title: "Next.js 16 Introduces Instant Full-Stack Compilations",
    description: "Vercel pushes the boundary of React frameworks with zero-latency hot module replacement.",
    category: "trending",
  },
  {
    title: "Docker Desktop Alternatives Gain Massive Popularity",
    description: "Open-source container engines see a huge influx of users following licensing changes.",
    category: "current",
  }
];

/**
 * TechNews Component
 * Displays multiple tech headlines (3-5) with titles and descriptions
 * Prioritizes current, trending, and high-impact topics
 * Structured to support real API integration later
 */
export default function TechNews({ onRefresh }: TechNewsProps) {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Helper to get random news
  const getRandomNews = () => {
    // Shuffle the entire array randomly
    const shuffled = [...mockNewsItems].sort(() => Math.random() - 0.5);
    // Take exactly 5 items
    return shuffled.slice(0, 5);
  };

  // Load initial random news items
  useEffect(() => {
    setNewsItems(getRandomNews());
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    // Get a fresh random batch of news
    setNewsItems(getRandomNews());
    setIsRefreshing(false);
    
    if (onRefresh) {
      onRefresh();
    }
  };

  return (
    <div className="bg-black/40 backdrop-blur border border-white/10 rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-gray-300 uppercase tracking-wide">
          Tech News
        </h3>
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="text-xs text-gray-400 hover:text-white transition-colors disabled:opacity-50 px-2 py-1 rounded"
          title="Refresh news"
        >
          {isRefreshing ? "⟳ Refreshing..." : "↻ Refresh"}
        </button>
      </div>
      
      {/* News Headlines List */}
      <div className="space-y-4">
        {newsItems.map((item, index) => (
          <div key={index}>
            <div className="space-y-1.5">
              <h4 className="text-sm font-semibold text-gray-200 leading-snug">
                {item.title}
              </h4>
              {item.description && (
                <p className="text-xs text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
            {/* Divider between headlines (except last) */}
            {index < newsItems.length - 1 && (
              <div className="mt-4 pt-4 border-t border-white/5" />
            )}
          </div>
        ))}
      </div>
      
      <p className="text-xs text-gray-500 pt-2">
        Stay informed about the latest tech trends and programming updates.
      </p>
    </div>
  );
}

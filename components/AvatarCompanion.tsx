"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

const characterImages: Record<string, string> = {
  explorer: "/characters/explorer.png",
  strategist: "/characters/strategist.png",
  dreamer: "/characters/dreamer.png",
  realist: "/characters/realist.png",
};

const greetings: Record<string, string[]> = {
  dashboard: [
    "Welcome back! Ready to climb the leaderboard?",
    "Your progress is impressive! What's our next goal?",
    "The coding world never sleeps. Glad you're back!"
  ],
  levels: [
    "A world of knowledge awaits! Which path will you conquer today?",
    "Every module is a new challenge. Choose wisely!",
    "Ready to unlock new skills? Let's pick a mission."
  ],
  webdev: [
    "The web is your canvas! Let's make it interactive.",
    "HTML, CSS, JS—the holy trinity of web dev. Let's go!",
    "Building the future of the internet, one tag at a time."
  ],
  python: [
    "Python's elegance is unmatched. Watch your indentation!",
    "Clear, readable, powerful. That's the Python way!",
    "From scripts to AI, Python can do it all. Let's code!"
  ],
  java: [
    "Strict typing, strong mind! Ready for some OOP?",
    "Blueprints and objects—Java's logic is rock solid.",
    "Write once, run anywhere. Let's compile some greatness!"
  ],
  default: [
    "Stay curious! Every quest starts with a single line of code.",
    "Believe in your logic. You've got this!",
    "Persistence is the secret key to mastery."
  ]
};

export default function AvatarCompanion() {
  const pathname = usePathname();
  const [character, setCharacter] = useState("explorer");
  const [message, setMessage] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isBubbleVisible, setIsBubbleVisible] = useState(false);

  useEffect(() => {
    // Load character preference
    const storedUser = localStorage.getItem("codequest-user");
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        if (user.character) setCharacter(user.character);
      } catch (e) {
        console.error("Failed to parse user data for companion", e);
      }
    }

    // Set initial visibility
    const timer = setTimeout(() => setIsVisible(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Determine the module and pick a random greeting
    let moduleKey = "default";
    if (pathname === "/dashboard") moduleKey = "dashboard";
    else if (pathname === "/levels") moduleKey = "levels";
    else if (pathname.includes("/level/")) {
      const levelId = parseInt(pathname.split("/").pop() || "0");
      if (levelId >= 5 && levelId <= 9) moduleKey = "webdev";
      else if (levelId >= 10 && levelId <= 14) moduleKey = "python";
      else if (levelId >= 15 && levelId <= 19) moduleKey = "java";
    }

    const possibleGreetings = greetings[moduleKey] || greetings.default;
    const randomGreeting = possibleGreetings[Math.floor(Math.random() * possibleGreetings.length)];
    
    // Trigger bubble animation
    setIsBubbleVisible(false);
    const timer = setTimeout(() => {
      setMessage(randomGreeting);
      setIsBubbleVisible(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [pathname]);

  if (!isVisible || pathname === "/dashboard") return null;

  return (
    <div className="fixed bottom-10 left-8 z-[100] flex flex-col items-start group">
      {/* Speech Bubble */}
      <div 
        className={`mb-4 max-w-[240px] bg-white/10 backdrop-blur-xl border border-white/20 p-5 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-700 origin-bottom-left ${
          isBubbleVisible ? "scale-100 opacity-100 translate-y-0" : "scale-0 opacity-0 translate-y-6"
        }`}
      >
        <div className="relative">
            <p className="text-sm font-bold text-white leading-relaxed italic">
              "{message}"
            </p>
        </div>
        {/* Tail - Pointing Left */}
        <div className="absolute -bottom-2 left-10 w-4 h-4 bg-white/10 border-r border-b border-white/20 rotate-45" />
      </div>

      {/* Avatar Container */}
      <div className="relative group cursor-help transition-transform duration-500 hover:scale-105 active:scale-95">
        <div className="absolute inset-x-[-20%] inset-y-[-10%] bg-sky-500/10 blur-3xl rounded-full group-hover:bg-sky-500/20 transition-colors duration-1000" />
        <div className="relative w-40 h-40 md:w-56 md:h-56 lg:w-64 lg:h-64">
          <Image
            src={characterImages[character] || characterImages.explorer}
            alt="Companion Avatar"
            fill
            className="object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.5)] group-hover:drop-shadow-[0_0_30px_rgba(0,242,255,0.4)] transition-all duration-700"
            priority
          />
        </div>
      </div>
    </div>
  );
}

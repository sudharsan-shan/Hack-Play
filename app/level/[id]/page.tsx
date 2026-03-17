"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import FlashCard from "./components/FlashCard";
import Level1Game from "@/components/Level1";
import Level3Game from "@/components/Level3";
import Level4Game from "@/components/Level4";
import FixTheBug from "@/components/FixTheBug";
import QuestRunner from "@/components/QuestRunner";
import PythonGameRunner from "@/components/PythonGameRunner";
import JavaGameRunner from "@/components/JavaGameRunner";
import WebDevGameRunner from "@/components/WebDevGameRunner";
import { level1FlashCards } from "./data/level1";
import { level2Slides } from "./data/level2";
import { WEB_DEV_LEVELS } from "./data/webDevLevels";
import { PYTHON_LEVELS } from "./data/pythonLevels";
import { JAVA_LEVELS } from "./data/javaLevels";
import { markLevelCompleted } from "@/lib/levelCompletion";

export default function LevelPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const currentLevel = parseInt(params.id);
  const nextLevel = currentLevel + 1;
  const levelId = params.id;
  const [completing, setCompleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isQuestComplete, setIsQuestComplete] = useState(false);

  // Handle XP changes - update local state, localStorage, and backend
  const handleXpChange = async (delta: number) => {
    // Update total XP in localStorage
    const storedUser = localStorage.getItem('codequest-user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      const currentTotalXp = user.xp || 0;
      const newTotalXp = Math.max(0, currentTotalXp + delta);
      user.xp = newTotalXp;
      localStorage.setItem('codequest-user', JSON.stringify(user));

      // Sync to backend (fire and forget)
      import('@/lib/api').then(({ addXP }) => {
        addXP(user.user_id, delta).catch(err => {
          console.error('Failed to sync XP to backend:', err);
        });
      });
    }
  };

  // Handle level completion and XP award
  const handleCompleteLevel = async () => {
    setCompleting(true);
    setError(null);
    
    try {
      await markLevelCompleted(currentLevel);
      // Navigate to next level after successful completion
      router.push(`/level/${nextLevel}`);
    } catch (err) {
      setError("Failed to complete level. Please try again.");
      console.error(err);
      setCompleting(false);
    }
  };

  // Determine which game to show based on level
  const getGameComponent = (xpHandler: (delta: number) => void, completeHandler: () => void) => {
    // Check if it's a Quest-based level (Web Dev 5-9, Python 10-14, or Java 15-19)
    const questLevel = WEB_DEV_LEVELS[currentLevel] || PYTHON_LEVELS[currentLevel] || JAVA_LEVELS[currentLevel];
    
    if (questLevel) {
      if (questLevel.language === 'python') {
        return <PythonGameRunner levelData={questLevel} onXpChange={xpHandler} onLevelComplete={completeHandler} />;
      } else if (questLevel.language === 'java') {
        return <JavaGameRunner levelData={questLevel} onXpChange={xpHandler} onLevelComplete={completeHandler} />;
      } else if (questLevel.language === 'webdev') {
        return <WebDevGameRunner levelData={questLevel} onXpChange={xpHandler} onLevelComplete={completeHandler} />;
      }
      return <QuestRunner levelData={questLevel} onXpChange={xpHandler} onLevelComplete={completeHandler} />;
    }
    
    // Fallback to legacy components for levels 1-4
    if (currentLevel === 1) return <Level1Game />;
    if (currentLevel === 2) return <FixTheBug />;
    if (currentLevel === 3) return <Level3Game />;
    if (currentLevel === 4) return <Level4Game />;
    
    return <p className="p-6">Level coming soon.</p>;
  };



  // Determine which slides to use based on level
  const questLevel = WEB_DEV_LEVELS[currentLevel] || PYTHON_LEVELS[currentLevel] || JAVA_LEVELS[currentLevel];
  const slides = currentLevel === 1 ? level1FlashCards : 
                 currentLevel === 2 ? level2Slides :
                 questLevel?.slides || null;

  if (!slides) {
    return <p className="p-6">Level coming soon.</p>;
  }

  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = slides.length;
  const currentSlide = slides[currentIndex];
  const isLastSlide = currentIndex === totalSlides - 1;
  const [mode, setMode] = useState<"slides" | "game">("slides");

  // Level-specific metadata
  const levelMetadata: Record<string, any> = {
    "1": {
      subtitle: "Level 1",
      title: "Intro to Programming",
      description: "Fundamental building blocks of code.",
    },
    "2": {
      subtitle: "Level 2",
      title: "Web Development Intro",
      description: "How the web works.",
    },
    "3": {
      subtitle: "Level 3",
      title: "Python Mastery",
      description: "Logic and flow with Python.",
    },
    "4": {
      subtitle: "Level 4",
      title: "Algorithms & OOP",
      description: "Data structures and objects.",
    }
  };

  const metadata = questLevel ? {
    subtitle: questLevel.subtitle,
    title: questLevel.title,
    description: questLevel.description
  } : levelMetadata[levelId] || {
    subtitle: "Level",
    title: "Curriculum Content",
    description: "Learn and practice your skills."
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    if (isLastSlide) {
      setMode("game");
      return;
    }

    setCurrentIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-sky-900 text-white flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-4xl space-y-8">
        {mode === "slides" && (
          <>
            <header className="text-center space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">
                {metadata.subtitle}
              </p>
              <h1 className="text-3xl md:text-4xl font-bold">
                {metadata.title}
              </h1>
              <p className="text-sm md:text-base text-slate-300">
                {metadata.description}
              </p>
            </header>

            <section className="flex justify-center">
              <FlashCard
                title={currentSlide.title}
                content={currentSlide.content}
                image={currentSlide.image}
              />
            </section>

            <section className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-4">
                <button
                  onClick={handlePrevious}
                  disabled={currentIndex === 0}
                  className="rounded-full bg-slate-800 px-4 py-2 text-sm font-medium text-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Previous
                </button>

                <span className="text-sm text-slate-200">
                  Slide {currentIndex + 1} of {totalSlides}
                </span>

                <button
                  onClick={handleNext}
                  className="rounded-full bg-emerald-400 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-300 transition-colors"
                >
                  {isLastSlide ? "Start Mini Game" : "Next"}
                </button>
              </div>
            </section>
          </>
        )}

        {mode === "game" && (
          <>
            <header className="text-center space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-300/80">
                {metadata.subtitle}
              </p>
              <h1 className="text-3xl md:text-4xl font-bold">
                {questLevel ? `${questLevel.title} Quest` : `Mini Game: ${metadata.title}`}
              </h1>
              <p className="text-sm md:text-base text-slate-300">
                {questLevel ? "Practice what you learned with these interactive activities." : "Challenge yourself with this interactive quest."}
              </p>
            </header>

            <section className="space-y-6">
              {getGameComponent(handleXpChange, () => {
                setIsQuestComplete(true);
              })}
            </section>

            {error && (
              <div className="text-center">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <section className="flex justify-center pt-4">
              <button
                onClick={handleCompleteLevel}
                disabled={completing || !isQuestComplete}
                className={`rounded-full px-6 py-3 text-base font-bold text-slate-950 transition-colors shadow-lg hover:shadow-xl disabled:opacity-30 disabled:cursor-not-allowed
                  ${isQuestComplete ? "bg-emerald-400 hover:bg-emerald-300" : "bg-slate-700 text-slate-400"}`}
              >
                {completing ? "Completing..." : isQuestComplete ? "Complete & Continue →" : "Finish Quest to Continue"}
              </button>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
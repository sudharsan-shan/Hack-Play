"use client";

import { useState, useEffect } from "react";
import { isLevelCompleted, markLevelCompleted } from "@/lib/levelCompletion";

// Component option interface
interface ComponentOption {
  id: string;
  label: string;
  amount: number;
}

// Game state type
type GameState = "playing" | "overBudget" | "correct" | "wrong";

// Component options with their bundle sizes (in KB)
const COMPONENT_OPTIONS: ComponentOption[] = [
  { id: "html", label: "Semantic HTML Structure", amount: 10 },
  { id: "css", label: "Optimized CSS Styles", amount: 40 },
  { id: "js", label: "Vanilla JavaScript Logic", amount: 50 },
  { id: "images", label: "Optimized WebP Images", amount: 150 },
  { id: "fonts", label: "Custom Web Fonts", amount: 100 },
  { id: "analytics", label: "Analytics Script", amount: 55 },
  { id: "gif", label: "Massive Unoptimized GIF", amount: 300 },
  { id: "jquery", label: "Heavy Legacy Library (jQuery)", amount: 80 },
  { id: "flash", label: "Legacy Flash Player", amount: 200 },
];

// Correct selections
const CORRECT_SELECTION: Set<string> = new Set([
  "html",
  "css",
  "js",
  "images",
  "fonts",
  "analytics",
]);

// Maximum bundle size budget
const MAX_BUNDLE_SIZE = 500;

// Correct total (10+40+50+150+100+55 = 405 KB)
const CORRECT_TOTAL = 405;

// Explanation text
const EXPLANATION_TEXT = `The correct selection builds a modern, fast, and fully functional web page while staying well under the 500 KB bundle limit. 
We included Semantic HTML, Optimized CSS, and Vanilla JS for the core structure, styling, and interactivity. Optimized WebP images provide visual flair without the massive overhead of unoptimized GIFs. Custom web fonts and an analytics script enhance the user experience and provide data without blowing up the budget. 
We avoided legacy tech like the Heavy jQuery library and Flash player, and we skipped the massive unoptimized GIF which would have slowed down the page load dramatically.`;

export default function FixTheBug() {
  const [selectedOptions, setSelectedOptions] = useState<Set<string>>(new Set());
  const [totalAmount, setTotalAmount] = useState(0);
  const [gameState, setGameState] = useState<GameState>("playing");
  const [showExplanation, setShowExplanation] = useState(false);
  const [levelCompleted, setLevelCompleted] = useState(false);

  // Check if level is already completed on mount
  useEffect(() => {
    const completed = isLevelCompleted(2);
    setLevelCompleted(completed);
  }, []);

  // Calculate total amount based on selected options
  useEffect(() => {
    let total = 0;
    selectedOptions.forEach((id) => {
      const option = COMPONENT_OPTIONS.find((opt) => opt.id === id);
      if (option) {
        total += option.amount;
      }
    });
    setTotalAmount(total);

    // Check if over budget
    if (total > MAX_BUNDLE_SIZE && gameState === "playing") {
      setGameState("overBudget");
      return;
    }
  }, [selectedOptions]);

  // Validate selection when player clicks "Check My Build"
  const validateSelection = () => {
    if (gameState !== "playing" || totalAmount > MAX_BUNDLE_SIZE) return;

    // Check if selection matches correct combination
    const isCorrectSelection =
      selectedOptions.size === CORRECT_SELECTION.size &&
      Array.from(selectedOptions).every((id) => CORRECT_SELECTION.has(id)) &&
      totalAmount === CORRECT_TOTAL;

    if (isCorrectSelection) {
      setGameState("correct");
      // Mark level as completed when correct answer is given
      if (!levelCompleted) {
        markLevelCompleted(2);
        setLevelCompleted(true);
      }
    } else {
      // Within budget but wrong selection
      setGameState("wrong");
      setShowExplanation(true);
    }
  };

  // Handle option toggle
  const handleToggleOption = (id: string) => {
    if (gameState === "overBudget" || gameState === "correct") {
      return; // Disable selections when over budget or correct
    }

    setSelectedOptions((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  // Handle try again
  const handleTryAgain = () => {
    setSelectedOptions(new Set());
    setTotalAmount(0);
    setGameState("playing");
    setShowExplanation(false);
  };

  // Handle show answer
  const handleShowAnswer = () => {
    setSelectedOptions(CORRECT_SELECTION);
    setGameState("wrong");
    setShowExplanation(true);
  };

  // Check if current selection is correct
  const isSelectionCorrect = (): boolean => {
    return (
      selectedOptions.size === CORRECT_SELECTION.size &&
      Array.from(selectedOptions).every((id) => CORRECT_SELECTION.has(id)) &&
      totalAmount === CORRECT_TOTAL
    );
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        // Enter to validate
        if (e.key === "Enter") {
            if (gameState === "playing" && totalAmount <= MAX_BUNDLE_SIZE && totalAmount > 0) {
                validateSelection();
            } else if (gameState === "overBudget" || gameState === "wrong") {
                handleTryAgain();
            }
            return;
        }

        // Numbers 1-9 to toggle options
        if (gameState === "playing") {
            const keyNum = parseInt(e.key);
            if (keyNum >= 1 && keyNum <= COMPONENT_OPTIONS.length) {
                const optionId = COMPONENT_OPTIONS[keyNum - 1].id;
                handleToggleOption(optionId);
            }
        }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameState, totalAmount, validateSelection, handleToggleOption, handleTryAgain]);

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Build The Web</h1>
          <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
            <p className="text-lg md:text-xl text-slate-200 mb-2">
              You have a <span className="font-bold text-emerald-400">Total Bundle Limit of {MAX_BUNDLE_SIZE} KB</span> for your page.
            </p>
            <p className="text-lg md:text-xl text-slate-200">
              Your goal is to <span className="font-bold text-blue-400">build a fast, modern landing page</span>.
            </p>
            <p className="text-base md:text-lg text-slate-300 mt-4">
              Select the tech components you will include in your page.
            </p>
          </div>
        </div>

        {/* Income and Total Display */}
        <div className="bg-slate-800/50 rounded-lg p-6 mb-8 border border-slate-700">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <p className="text-sm text-slate-400 mb-1">Bundle Limit</p>
              <p className="text-2xl font-bold text-emerald-400">
                {MAX_BUNDLE_SIZE} KB
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-400 mb-1">Selected Size</p>
              <p
                className={`text-2xl font-bold ${
                  totalAmount > MAX_BUNDLE_SIZE
                    ? "text-red-400"
                    : totalAmount === CORRECT_TOTAL && isSelectionCorrect()
                    ? "text-green-400"
                    : "text-yellow-400"
                }`}
              >
                {totalAmount} KB
              </p>
              {totalAmount > MAX_BUNDLE_SIZE && (
                <p className="text-sm text-red-400 mt-1 font-semibold">Over Limit!</p>
              )}
            </div>
          </div>
        </div>

        {/* Expense Options */}
        <div className="space-y-3 mb-8">
          {COMPONENT_OPTIONS.map((option) => {
            const isSelected = selectedOptions.has(option.id);
            const isDisabled = gameState === "overBudget" || gameState === "correct";

            return (
              <button
                key={option.id}
                onClick={() => handleToggleOption(option.id)}
                disabled={isDisabled}
                className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                  isSelected
                    ? "bg-blue-600/30 border-blue-400 shadow-lg"
                    : "bg-slate-800/50 border-slate-700 hover:border-slate-600"
                } ${
                  isDisabled
                    ? "opacity-60 cursor-not-allowed"
                    : "cursor-pointer hover:scale-[1.02]"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className={`text-lg font-medium ${isSelected ? "text-blue-200" : "text-slate-200"}`}>
                    {option.label}
                  </span>
                  <span className={`text-xl font-bold ${isSelected ? "text-blue-300" : "text-slate-400"}`}>
                    {option.amount} KB
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Game State Messages */}
        {gameState === "overBudget" && (
          <div className="bg-red-900/50 rounded-lg p-6 mb-6 border-2 border-red-500">
            <h3 className="text-2xl font-bold text-red-300 mb-4 text-center">⚠️ Over Bundle Size</h3>
            <p className="text-lg text-red-200 mb-6 text-center">
              Your page is too heavy and will load slowly! Remove some unnecessary components.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <button
                onClick={handleTryAgain}
                className="px-6 py-3 bg-slate-600 hover:bg-slate-700 rounded-lg font-semibold transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={handleShowAnswer}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
              >
                Show Correct Setup & Explanation
              </button>
            </div>
          </div>
        )}

        {gameState === "correct" && (
          <div className="bg-green-900/50 rounded-lg p-6 mb-6 border-2 border-green-500">
            <h3 className="text-2xl font-bold text-green-300 mb-4 text-center">✓ Web Page Built Perfectly!</h3>
            <p className="text-lg text-green-200 mb-4 text-center leading-relaxed">
              You selected modern, optimized technologies and stayed under the bundle limit.
              <br />
              Your page is now lighting fast!
            </p>
            <div className="bg-green-800/30 rounded-lg p-4 mt-4 mb-4">
              <p className="text-sm text-green-200">
                <span className="font-semibold">Total Size:</span> {totalAmount} KB (
                {MAX_BUNDLE_SIZE - totalAmount} KB buffer remaining for future updates)
              </p>
            </div>
            {!showExplanation && (
              <div className="flex justify-center">
                <button
                  onClick={() => setShowExplanation(true)}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition-colors"
                >
                  View Explanation
                </button>
              </div>
            )}
          </div>
        )}

        {gameState === "wrong" && (
          <div className="bg-yellow-900/50 rounded-lg p-6 mb-6 border-2 border-yellow-500">
            <h3 className="text-2xl font-bold text-yellow-300 mb-4 text-center">
              Suboptimal Tech Stack
            </h3>
            <p className="text-lg text-yellow-200 mb-4 text-center">
              Your size is within limits, but you included legacy or unneeded features, or missed core features.
            </p>
          </div>
        )}

        {/* Explanation Card */}
        {showExplanation && (
          <div className="bg-slate-800/80 rounded-lg p-6 md:p-8 mb-6 border-2 border-blue-500">
            <h3 className="text-2xl font-bold text-blue-300 mb-4">📚 Optimal Setup Explanation</h3>
            
            {/* Show correct budget breakdown */}
            <div className="bg-slate-900/50 rounded-lg p-4 mb-6 border border-slate-700">
              <h4 className="text-lg font-semibold text-blue-200 mb-3">Correct Stack Breakdown:</h4>
              <div className="space-y-2">
                {COMPONENT_OPTIONS.filter((opt) => CORRECT_SELECTION.has(opt.id)).map((option) => {
                  return (
                    <div key={option.id} className="flex justify-between text-slate-200">
                      <span>{option.label}:</span>
                      <span className="font-semibold">{option.amount} KB</span>
                    </div>
                  );
                })}
                <div className="border-t border-slate-600 pt-2 mt-2 flex justify-between text-lg font-bold text-green-300">
                  <span>Total Size:</span>
                  <span>{CORRECT_TOTAL} KB</span>
                </div>
                <div className="text-sm text-slate-400 mt-1">
                  Space Remaining: {MAX_BUNDLE_SIZE - CORRECT_TOTAL} KB
                </div>
              </div>
            </div>

            {/* Explanation text */}
            <div className="bg-slate-900/50 rounded-lg p-4 mb-6 border border-slate-700">
              <h4 className="text-lg font-semibold text-blue-200 mb-3">Why This Stack Works:</h4>
              <p className="text-base md:text-lg text-slate-200 leading-relaxed whitespace-pre-line">
                {EXPLANATION_TEXT}
              </p>
            </div>

            {/* Acknowledge button */}
            <div className="flex justify-center">
              <button
                onClick={() => {
                  setShowExplanation(false);
                  if (gameState === "wrong") {
                    handleTryAgain();
                  }
                }}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-lg transition-colors"
              >
                {gameState === "wrong" ? "Try Again" : "Close"}
              </button>
            </div>
          </div>
        )}

        {/* Validation button (only show when playing and not over budget) */}
        {gameState === "playing" && totalAmount <= MAX_BUNDLE_SIZE && totalAmount > 0 && (
          <div className="flex justify-center">
            <button
              onClick={validateSelection}
              className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-lg font-bold text-lg transition-colors shadow-lg"
            >
              Check My Build
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
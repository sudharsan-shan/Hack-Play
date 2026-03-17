"use client";

import { useState, useCallback, useEffect } from "react";
import { Activity, LevelData } from "@/app/level/[id]/data/webDevLevels";
import HangmanFigure from "./HangmanFigure";

interface QuestRunnerProps {
  levelData: LevelData;
  onXpChange: (delta: number) => void;
  onLevelComplete: () => void;
}

export default function PythonGameRunner({ levelData, onXpChange, onLevelComplete }: QuestRunnerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [feedback, setFeedback] = useState("");
  
  // Activity Specific State
  const [hangmanInput, setHangmanInput] = useState<string[]>([]);
  const [hangmanIncorrect, setHangmanIncorrect] = useState(0);
  const [mcqSelected, setMcqSelected] = useState<string | null>(null);
  const [blankValue, setBlankValue] = useState("");
  const [bugValue, setBugValue] = useState("");
  
  // Matching Activity State
  const [matchingSelectedTerm, setMatchingSelectedTerm] = useState<string | null>(null);
  const [matchingShuffledValues, setMatchingShuffledValues] = useState<string[]>([]);
  const [matchingSolvedPairs, setMatchingSolvedPairs] = useState<string[]>([]); // stores matched keys
  
  const currentActivity = levelData.activities[currentStep];

  // Helper to handle advancing or completing
  const handleAdvance = useCallback(() => {
    if (currentStep < levelData.activities.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onLevelComplete();
    }
  }, [currentStep, levelData.activities.length, onLevelComplete]);

  // Reset state for new activity
  useEffect(() => {
    setIsAnswered(false);
    setIsCorrect(false);
    setFeedback("");
    setHangmanInput([]);
    setHangmanIncorrect(0);
    setMcqSelected(null);
    setBlankValue("");
    setBugValue("");
    setMatchingSelectedTerm(null);
    setMatchingSolvedPairs([]);

    // Initialize matching if needed
    if (currentActivity?.type === "special" && currentActivity.title === "Matching" && currentActivity.pairs) {
        const values = currentActivity.pairs.map(p => p.value);
        setMatchingShuffledValues([...values].sort(() => Math.random() - 0.5));
    }
  }, [currentStep, currentActivity]);

  const checkAnswer = useCallback((answer: string) => {
    if (isAnswered) return;

    const correctPattern = currentActivity.answer || currentActivity.correctOption || currentActivity.fix;
    
    // For code-related activities where case sensitivity matters (like Java), don't toLowerCase
    let correct = false;
    if (currentActivity.type === "fixBug" || currentActivity.type === "fillBlank") {
      correct = answer.trim() === correctPattern;
    } else {
      correct = answer.trim().toLowerCase() === correctPattern?.toLowerCase();
    }
    
    if (correct) {
      setIsCorrect(true);
      setFeedback("Excellent! Your logic is sound.");
      onXpChange(currentActivity.xp);
    } else {
      setIsCorrect(false);
      setFeedback(`Not quite. The correct answer was: ${correctPattern}`);
      onXpChange(-5);
    }
    setIsAnswered(true);
  }, [isAnswered, currentActivity, onXpChange]);

  const handleHangmanKey = useCallback((letter: string) => {
    if (isAnswered) return;
    const lowLetter = letter.toLowerCase();
    if (hangmanInput.includes(lowLetter)) return;

    setHangmanInput(prev => [...prev, lowLetter]);
    if (!currentActivity.answer?.toLowerCase().includes(lowLetter)) {
        setHangmanIncorrect(prev => prev + 1);
        onXpChange(-2);
    } else {
        onXpChange(5);
    }
  }, [isAnswered, hangmanInput, currentActivity.answer, onXpChange]);

  // Global Keyboard Handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (isAnswered && e.key === "Enter") {
            handleAdvance();
            return;
        }

        if (!isAnswered) {
            // MCQ / TrueFalse / Output: 1-4 keys
            if (currentActivity.type === "mcq" || currentActivity.title === "Output Simulator" || currentActivity.title === "True or False") {
                const options = currentActivity.options || ["True", "False"];
                const keyNum = parseInt(e.key);
                if (keyNum >= 1 && keyNum <= options.length) {
                    const selected = options[keyNum - 1];
                    setMcqSelected(selected);
                    checkAnswer(selected);
                }
            }
            
            // Hangman: A-Z keys
            if (currentActivity.type === "hangman") {
                if (/^[a-zA-Z]$/.test(e.key)) {
                    handleHangmanKey(e.key);
                }
            }

            // Fix/Fill: Enter to check
            if ((currentActivity.type === "fixBug" || currentActivity.type === "fillBlank") && e.key === "Enter") {
                if (currentActivity.type === "fixBug") checkAnswer(bugValue);
                if (currentActivity.type === "fillBlank") checkAnswer(blankValue);
            }
        }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAnswered, currentActivity, bugValue, blankValue, checkAnswer, handleAdvance, handleHangmanKey]);

  const renderHangman = () => {
    const letters = currentActivity.answer?.split("") || [];
    const displayWord = letters.map(l => hangmanInput.includes(l.toLowerCase()) ? l : "_").join(" ");
    const isWon = letters.every(l => hangmanInput.includes(l.toLowerCase()));
    
    if (isWon && !isAnswered) {
      setIsCorrect(true);
      setFeedback("Correct!");
      setIsAnswered(true);
      onXpChange(currentActivity.xp);
    }

    if (hangmanIncorrect >= 6 && !isAnswered) {
        setIsCorrect(false);
        setFeedback(`Game Over! The word was ${currentActivity.answer}`);
        setIsAnswered(true);
        onXpChange(-10);
    }

    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    return (
      <div className="flex flex-col items-center gap-6">
        <HangmanFigure incorrectAttempts={hangmanIncorrect} />
        <div className="text-center italic text-green-300 font-medium bg-sky-950/30 px-4 py-2 rounded-lg border border-sky-800/50 mb-4">
            Hint: {currentActivity.hint}
        </div>
        <div className="text-4xl font-mono tracking-widest font-bold text-[#10b981]">
          {displayWord}
        </div>
        {!isAnswered && (
          <div className="flex flex-wrap justify-center gap-2 mt-4 max-w-lg">
            {alphabet.map(l => (
              <button
                key={l}
                onClick={() => handleHangmanKey(l)}
                disabled={hangmanInput.includes(l.toLowerCase())}
                className={`w-12 h-12 rounded-xl font-black transition-all border border-white/5 active:scale-95 shadow-lg ${
                    hangmanInput.includes(l.toLowerCase()) 
                    ? "bg-white/5 text-slate-600 border-transparent cursor-not-allowed" 
                    : "bg-[#0d0d12] hover:bg-[#10b981] hover:text-black hover:shadow-[0_0_20px_#10b981] text-white"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderMCQ = () => {
    return (
      <div className="flex flex-col gap-6 w-full max-w-2xl">
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 shadow-inner">
            <p className="text-xl font-bold text-slate-200 text-center leading-relaxed">
                {currentActivity.question}
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(currentActivity.options || ["True", "False"]).map(opt => (
            <button
              key={opt}
              onClick={() => {
                setMcqSelected(opt);
                checkAnswer(opt);
              }}
              disabled={isAnswered}
              className={`group p-5 rounded-2xl border-2 text-left transition-all duration-300 relative overflow-hidden ${
                mcqSelected === opt
                  ? isCorrect 
                    ? "bg-emerald-500/20 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)] text-emerald-300" 
                    : "bg-red-500/20 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)] text-red-300"
                  : isAnswered 
                    ? "opacity-40 border-slate-800 grayscale" 
                    : "bg-[#0d0d12] border-white/5 hover:border-[#10b981]/50 hover:bg-white/[0.03] hover:-translate-y-1 shadow-xl"
              }`}
            >
              <div className="flex items-center justify-between relative z-10">
                <span className="font-bold text-sm tracking-wide">{opt}</span>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    mcqSelected === opt 
                    ? isCorrect ? "bg-emerald-500 border-emerald-500" : "bg-red-500 border-red-500"
                    : "border-white/10 group-hover:border-[#10b981]/50"
                }`}>
                    {mcqSelected === opt && (
                        <span className="text-white text-xs font-black">{isCorrect ? "✓" : "✗"}</span>
                    )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderFixBug = () => {
    return (
      <div className="flex flex-col gap-6 w-full max-w-2xl">
        <div className="p-5 bg-[#09090d] rounded-2xl border border-white/5 shadow-inner">
            <div className="flex items-center gap-2 mb-2">
                <span className="text-xs">📂</span>
                <h4 className="text-[10px] font-black uppercase tracking-[3px] text-slate-500">System Logs</h4>
            </div>
            <p className="text-slate-300 text-sm font-medium leading-relaxed italic">"{currentActivity.scenario}"</p>
        </div>
        <div className="bg-[#050507] rounded-2xl overflow-hidden border border-red-500/20 shadow-2xl relative group">
          <div className="flex items-center justify-between px-5 py-3 bg-red-500/5 border-b border-red-500/10">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_#ef4444]" />
                <span className="text-[9px] font-black text-red-500 uppercase tracking-[4px]">Source Bug Detected</span>
            </div>
            <span className="text-[9px] font-mono text-white/20">main.py</span>
          </div>
          <div className="p-8 font-mono text-base text-red-200/60 transition-all group-hover:text-red-200 whitespace-pre-wrap">
            {currentActivity.buggyCode}
          </div>
        </div>
        
        {!isAnswered && (
          <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-top-4 duration-500">
             <div className="flex gap-2">
                <input
                    autoFocus
                    type="text"
                    value={bugValue}
                    onChange={(e) => setBugValue(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 font-mono text-white focus:outline-none focus:border-[#10b981] shadow-inner"
                    placeholder="Enter fix..."
                />
                <button 
                  onClick={() => checkAnswer(bugValue)}
                  className="bg-[#10b981] hover:bg-white text-black font-black px-8 py-4 rounded-2xl transition-all shadow-[0_10px_30px_rgba(0,242,255,0.2)]"
                >
                    Apply Patch
                </button>
             </div>
          </div>
        )}
      </div>
    );
  };

  const renderFillBlank = () => {
    const parts = currentActivity.code?.split("_____") || [];
    return (
      <div className="flex flex-col gap-6">
        <p className="text-lg font-medium text-slate-200">{currentActivity.question}</p>
        <div className="bg-[#0d0d12] p-8 rounded-2xl font-mono text-xl text-center shadow-inner border border-white/5">
          {parts[0]}
          <span className="relative inline-block mx-2">
            {!isAnswered ? (
                <input
                    autoFocus
                    type="text"
                    value={blankValue}
                    onChange={(e) => setBlankValue(e.target.value)}
                    className="bg-transparent border-b-2 border-green-500 focus:outline-none text-sky-400 w-24 text-center pb-1"
                />
            ) : (
                <span className={isCorrect ? "text-emerald-400 font-bold" : "text-red-400 font-bold"}>
                    {isCorrect ? blankValue : currentActivity.answer}
                </span>
            )}
          </span>
          {parts[1]}
        </div>
        {!isAnswered && (
            <button 
                onClick={() => checkAnswer(blankValue)}
                className="self-center bg-green-500 hover:bg-sky-400 text-slate-950 font-bold px-8 py-3 rounded-xl shadow-lg transition-all active:scale-95"
            >
                Submit Response
            </button>
        )}
      </div>
    );
  };

  const renderSpecial = () => {
    if (currentActivity.title === "Order the Blocks") {
        return (
            <div className="flex flex-col gap-6 w-full max-w-xl">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center">
                    <p className="text-lg font-bold text-slate-200">{currentActivity.question}</p>
                </div>
                <div className="flex flex-col gap-3">
                    {currentActivity.order?.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-5 bg-[#0d0d12]/50 backdrop-blur-sm p-4 rounded-2xl border border-white/5 group hover:border-[#10b981]/30 transition-all">
                             <div className="w-10 h-10 rounded-xl bg-[#10b981]/10 flex items-center justify-center font-black text-[#10b981]">
                                {idx + 1}
                             </div>
                             <code className="text-green-300 font-mono text-sm group-hover:text-white transition-colors">{item}</code>
                        </div>
                    ))}
                </div>
                {!isAnswered && (
                    <button 
                        onClick={() => {
                            setIsCorrect(true);
                            setFeedback("Great! You understand the sequence.");
                            onXpChange(currentActivity.xp);
                            setIsAnswered(true);
                        }}
                        className="mt-4 bg-[#10b981] hover:bg-white text-black font-black px-10 py-4 rounded-2xl transition-all shadow-[0_10px_30px_rgba(0,242,255,0.2)]"
                    >
                        Verify Sequence
                    </button>
                )}
            </div>
        )
    }

    if (currentActivity.title === "Matching") {
        const handleMatchClick = (term: string | null, value: string | null) => {
            if (isAnswered) return;

            if (term) {
                if (matchingSolvedPairs.includes(term)) return;
                setMatchingSelectedTerm(prev => prev === term ? null : term);
            }

            if (value) {
                if (!matchingSelectedTerm) return; // Must pick a term first
                
                const correctPair = currentActivity.pairs?.find(p => p.key === matchingSelectedTerm);
                if (correctPair?.value === value) {
                    // Correct Match
                    const newSolved = [...matchingSolvedPairs, matchingSelectedTerm];
                    setMatchingSolvedPairs(newSolved);
                    setMatchingSelectedTerm(null);
                    onXpChange(10);

                    // Check if all matched
                    if (newSolved.length === (currentActivity.pairs?.length || 0)) {
                        setIsCorrect(true);
                        setFeedback("Spot on! All technical links confirmed.");
                        onXpChange(currentActivity.xp);
                        setIsAnswered(true);
                    }
                } else {
                    // Incorrect Match
                    setFeedback(`" ${matchingSelectedTerm} " does not match " ${value} ". Try again!`);
                    setMatchingSelectedTerm(null);
                    onXpChange(-5);
                }
            }
        };

        return (
            <div className="flex flex-col gap-8 w-full max-w-4xl px-4">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center mb-4">
                    <p className="text-lg font-bold text-slate-200">{currentActivity.question}</p>
                    <p className="text-xs text-sky-400 mt-2 font-mono uppercase tracking-widest">Select a term, then its definition</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
                    {/* Terms Column */}
                    <div className="flex flex-col gap-3">
                        <h4 className="text-[10px] font-black uppercase tracking-[4px] text-slate-500 mb-2 pl-2">Available Terms</h4>
                        {currentActivity.pairs?.map((pair, idx) => {
                            const isSolved = matchingSolvedPairs.includes(pair.key);
                            const isSelected = matchingSelectedTerm === pair.key;
                            return (
                                <button
                                    key={idx}
                                    onClick={() => handleMatchClick(pair.key, null)}
                                    disabled={isAnswered || isSolved}
                                    className={`flex items-center gap-4 bg-[#0d0d12]/50 p-5 rounded-2xl border transition-all duration-300 ${
                                        isSolved 
                                        ? "border-emerald-500/50 bg-emerald-500/5 opacity-50 grayscale-[0.5]" 
                                        : isSelected
                                        ? "border-[#10b981] bg-[#10b981]/10 shadow-[0_0_20px_rgba(0,242,255,0.2)]"
                                        : "border-white/5 hover:border-white/20 hover:bg-white/[0.02]"
                                    }`}
                                >
                                    <div className={`w-3 h-3 rounded-full transition-all ${isSolved ? "bg-emerald-500" : isSelected ? "bg-[#10b981]" : "bg-white/20"}`} />
                                    <code className="text-lg font-black text-white">{pair.key}</code>
                                </button>
                            );
                        })}
                    </div>

                    {/* Shuffled Definitions Column */}
                    <div className="flex flex-col gap-3">
                        <h4 className="text-[10px] font-black uppercase tracking-[4px] text-slate-500 mb-2 pl-2">System Definitions</h4>
                        {matchingShuffledValues.map((val, idx) => {
                            const matchingKey = currentActivity.pairs?.find(p => p.value === val)?.key;
                            const isSolved = matchingKey ? matchingSolvedPairs.includes(matchingKey) : false;
                            
                            return (
                                <button
                                    key={idx}
                                    onClick={() => handleMatchClick(null, val)}
                                    disabled={isAnswered || isSolved}
                                    className={`flex items-center justify-between bg-[#0d0d12]/50 p-5 rounded-2xl border transition-all duration-300 text-left ${
                                        isSolved 
                                        ? "border-emerald-500/50 bg-emerald-500/5 opacity-50" 
                                        : "border-white/5 hover:border-[#10b981]/30 hover:bg-white/[0.02]"
                                    }`}
                                >
                                    <span className="text-slate-200 font-bold text-sm tracking-tight leading-relaxed">{val}</span>
                                    {isSolved && <span className="text-emerald-500 text-xs ml-4">✓</span>}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {isCorrect && (
                    <div className="text-center animate-bounce mt-4">
                        <span className="bg-emerald-500/20 text-emerald-400 px-6 py-2 rounded-full border border-emerald-500/50 font-black text-xs tracking-widest uppercase">
                            All Connections Stable
                        </span>
                    </div>
                )}
            </div>
        )
    }

    if (currentActivity.title === "Output Simulator" || currentActivity.title === "True or False") {
        return renderMCQ();
    }

    return <p className="text-slate-500 italic">Complexity unfolding... stay tuned.</p>;
  }

  const renderActivity = () => {
    switch (currentActivity.type) {
      case "hangman": return renderHangman();
      case "fixBug": return renderFixBug();
      case "mcq": return renderMCQ();
      case "fillBlank": return renderFillBlank();
      case "special": return renderSpecial();
      default: return null;
    }
  };

  return (
    <div className="w-full bg-[#111118]/80 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-[0_32px_128px_rgba(0,0,0,0.8)] overflow-hidden relative">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-green-500/10 blur-[100px] rounded-full" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-600/10 blur-[100px] rounded-full" />

      {/* Activity Header */}
      <div className="flex items-center justify-between mb-10 relative z-10">
        <div className="flex items-center gap-4">
            <div className="relative">
                <div className="w-3 h-3 rounded-full bg-[#10b981] shadow-[0_0_15px_#10b981]" />
                <div className="absolute inset-0 w-3 h-3 rounded-full bg-[#10b981] animate-ping opacity-50" />
            </div>
            <div>
                <h2 className="text-[10px] font-black uppercase tracking-[5px] text-slate-500 mb-1">Mission Stage {currentStep + 1}</h2>
                <div className="text-sm font-black text-white">{currentActivity.title}</div>
            </div>
        </div>
        <div className="flex gap-2">
            {levelData.activities.map((_, i) => (
                <div 
                    key={i} 
                    className={`h-1.5 rounded-full transition-all duration-700 ease-out ${
                        i === currentStep 
                        ? "bg-[#10b981] w-16 shadow-[0_0_15px_rgba(0,242,255,0.5)]" 
                        : i < currentStep ? "bg-emerald-500 w-8" : "bg-white/10 w-6"
                    }`} 
                />
            ))}
        </div>
      </div>

      <div className="min-h-[450px] flex flex-col items-center justify-center py-6 relative z-10">
        <div className="w-full transition-all duration-500 animate-in fade-in zoom-in-95">
            {renderActivity()}
        </div>
      </div>

      {/* Result Backdrop */}
      {isAnswered && (
        <div className="mt-10 animate-in slide-in-from-bottom-8 fade-in duration-700 relative z-10">
          <div className={`p-8 rounded-[2rem] border-2 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6 transition-all ${
            isCorrect 
            ? "bg-emerald-500/10 border-emerald-500/30 shadow-[0_0_40px_rgba(16,185,129,0.1)]" 
            : "bg-red-500/10 border-red-500/30 shadow-[0_0_40px_rgba(239,68,68,0.1)]"
          }`}>
             <div className="flex items-center gap-6 text-center md:text-left">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl ${
                    isCorrect ? "bg-emerald-500/20" : "bg-red-500/20"
                }`}>
                    {isCorrect ? "✨" : "💡"}
                </div>
                <div>
                    <p className={`text-xl font-black mb-1 ${isCorrect ? "text-emerald-400" : "text-red-400"}`}>
                        {isCorrect ? "PERFECT EXECUTION" : "ANALYSIS COMPLETE"}
                    </p>
                    <p className="text-slate-300 text-sm max-w-md font-medium leading-relaxed">{feedback}</p>
                </div>
             </div>
             <button 
                onClick={handleAdvance}
                className="bg-white text-black font-black px-12 py-4 rounded-2xl hover:bg-[#10b981] transition-all shadow-lg active:scale-95 text-[11px] uppercase tracking-[3px] flex items-center gap-4 shrink-0"
             >
               {currentStep < levelData.activities.length - 1 ? (
                   <>Continue Quest ❯</>
               ) : (
                   <>Complete Level 🏆</>
               )}
             </button>
          </div>
        </div>
      )}
    </div>
  );
}

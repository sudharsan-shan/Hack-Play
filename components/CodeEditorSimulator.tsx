"use client";

import { useState, useRef, useEffect } from "react";
import MonacoEditor from "@monaco-editor/react";
import { explainError } from "@/lib/gemini";

interface CodeModule {
  id: string;
  title: string;
  language: string;
  code: string;
  description: string;
}

const TEMPLATES: Record<string, string> = {
  python: '# Code Realm: Python Environment\n# Neon Blue Theme Active\n\ndef welcome():\n    name = "User"\n    print(f"Hello {name}, welcome to Code Realm!")\n\nwelcome()',
  java: '// Code Realm: JDK Environment\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Initializing System...");\n        int version = 2026;\n        System.out.println("Code Realm v" + version + " Online.");\n    }\n}',
  javascript: '// Code Realm: V8 Environment\nconst systemName = "Code Realm";\nconsole.log(`System ${systemName} is fully functional.`);',
  c: '// Code Realm: GCC Simulator\n#include <stdio.h>\n\nint main() {\n    printf("Target acquired: Learning Mode\\n");\n    return 0;\n}',
  cpp: '// Code Realm: G++ Simulator\n#include <iostream>\n\nint main() {\n    std::cout << "Vector status: GREEN" << std::endl;\n    return 0;\n}',
};

const LOCKED_LANGUAGES = ["java", "javascript", "cpp"];

const MODULES: CodeModule[] = [
    { id: 'm1', title: 'Python Control Flow', language: 'python', code: 'if 10 > 5:\n    print("Condition met!")\nelse:\n    print("Impossible")', description: 'Conditional logic simulation.' },
    { id: 'm4', title: 'C Memory Allocation', language: 'c', code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int* ptr = (int*)malloc(sizeof(int));\n    *ptr = 100;\n    printf("Value: %d\\n", *ptr);\n    free(ptr);\n    return 0;\n}', description: 'Dynamic memory logic.' },
];

export default function CodeEditorSimulator() {
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState<string>(TEMPLATES.python);
  const [outputLines, setOutputLines] = useState<string[]>([]);
  const [error, setError] = useState<{ type: string, msg: string, line?: number } | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isBuilding, setIsBuilding] = useState(false);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [isAIExplaining, setIsAIExplaining] = useState(false);

  // --- Interactive Input State ---
  const [progState, setProgState] = useState<{ vars: Record<string, any>, lines: string[], lineIdx: number } | null>(null);
  const [isWaitingForInput, setIsWaitingForInput] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [pendingInputVar, setPendingInputVar] = useState<string | null>(null);
  
  const editorRef = useRef<any>(null);

  const safeEvaluate = (expression: string, vars: Record<string, any>) => {
    try {
        // Strip trailing semicolon and outer quotes
        let expr = expression.trim().replace(/;$/, '').trim();
        
        // If it's a string literal, return it
        if ((expr.startsWith('"') && expr.endsWith('"')) || (expr.startsWith("'") && expr.endsWith("'"))) {
            return expr.replace(/^["']|["']$/g, '');
        }

        // Replace variables with their values
        Object.keys(vars).sort((a, b) => b.length - a.length).forEach(key => {
            const regex = new RegExp(`\\b${key}\\b`, 'g');
            expr = expr.replace(regex, vars[key]);
        });

        // Basic arithmetic regex check to avoid dangerous evals
        if (/^[0-9+\-*/().\s]+$/.test(expr)) {
            try {
                const result = Function(`'use strict'; return (${expr})`)();
                return typeof result === 'number' ? Number(result.toFixed(4)) : result;
            } catch (e) {
                return expr;
            }
        }
        return expr;
    } catch (e) {
        return expression.replace(/[";]/g, '').trim();
    }
  };

  const formatErrorMessage = (lang: string, msg: string, line?: number) => {
    switch(lang) {
        case 'python':
            return {
                type: 'Traceback (most recent call last)',
                msg: `  File "main.py", line ${line || '?'}\n    ${msg}\nSyntaxError: invalid syntax`
            };
        case 'java':
            return {
                type: 'Exception in thread "main"',
                msg: `java.lang.Error: ${msg}\n\tat Main.main(Main.java:${line || '?'})`
            };
        case 'c':
        case 'cpp':
            return {
                type: 'Compilation Error',
                msg: `main.${lang === 'c' ? 'c' : 'cpp'}:${line || '?'}:0: error: ${msg}\n[Exit Code 1]`
            };
        default:
            return { type: 'Error', msg };
    }
  };

  const executeStep = (currentState: { vars: Record<string, any>, lines: string[], lineIdx: number }, lang: string) => {
    let { vars, lines, lineIdx } = currentState;
    let newLogs: string[] = [];
    let nextIdx = lineIdx;

    while (nextIdx < lines.length) {
        let line = lines[nextIdx].trim();
        nextIdx++;

        if (!line || line.startsWith("#") || line.startsWith("//") || line.startsWith("/*")) continue;

        // --- INPUT DETECTION ---
        // Python: x = input("prompt"), x = int(input()), etc.
        const pyInputMatch = line.match(/(?:(\w+)\s*=\s*)?(?:int|float|str)?\(?\s*input\((.*?)\)\s*\)?/);
        if (lang === 'python' && pyInputMatch) {
            const [fullMatch, varName, prompt] = pyInputMatch;
            const cleanPrompt = prompt ? prompt.replace(/['"]/g, '').trim() : "";
            if (cleanPrompt) newLogs.push(cleanPrompt);
            
            setPendingInputVar(varName || "_temporary_"); // Support input() without assignment
            setIsWaitingForInput(true);
            setProgState({ vars, lines, lineIdx: nextIdx });
            setOutputLines(prev => [...prev, ...newLogs]);
            return;
        }

        // C: scanf("%d", &x)
        const cScanfMatch = line.match(/scanf\s*\(.*,\s*&?(\w+)\)/);
        if (lang === 'c' && cScanfMatch) {
            const [_, varName] = cScanfMatch;
            setPendingInputVar(varName);
            setIsWaitingForInput(true);
            setProgState({ vars, lines, lineIdx: nextIdx });
            setOutputLines(prev => [...prev, ...newLogs]);
            return;
        }

        // Java: sc.nextLine(), sc.nextInt(), etc.
        const javaInputMatch = line.match(/(?:(?:\w+)\s+(\w+)\s*=\s*)?\w+\.next(?:Line|Int|Double)?\(\)/);
        if (lang === 'java' && javaInputMatch) {
            const [_, varName] = javaInputMatch;
            setPendingInputVar(varName || "_temporary_");
            setIsWaitingForInput(true);
            setProgState({ vars, lines, lineIdx: nextIdx });
            setOutputLines(prev => [...prev, ...newLogs]);
            return;
        }

        // --- VARIABLE ASSIGNMENT ---
        const varMatch = line.match(/^(?:let|const|int|float|double|long|short|char|bool|var)?\s*(\w+)\s*=\s*(.*)$/);
        if (varMatch) {
            const [_, name, val] = varMatch;
            const processedVal = safeEvaluate(val, vars);
            vars[name] = processedVal;
            continue;
        }

        // --- PRINT DETECTION ---
        const printPatterns = [
            { regex: /print\((.*)\)/ },
            { regex: /System\.out\.println\((.*)\)/ },
            { regex: /console\.log\((.*)\)/ },
            { regex: /printf\("(.*?)"(.*)\)/ },
            { regex: /std::cout\s*<<\s*(.*)/ },
        ];

        for (const p of printPatterns) {
            const match = line.match(p.regex);
            if (match) {
                let content = match[1];
                // Variable interpolation
                Object.keys(vars).forEach(key => {
                    const regex = new RegExp(`\\b${key}\\b`, 'g');
                    content = content.replace(regex, vars[key]);
                });

                if (lang === 'c' && line.includes('printf')) {
                    let formatStr = match[1];
                    let args = match[2] ? match[2].split(',').map(s => s.trim()) : [];
                    let finalStr = formatStr.replace(/["']/g, '');
                    args.forEach((arg, idx) => {
                         if (idx === 0) return;
                         const val = vars[arg] || arg;
                         finalStr = finalStr.replace(/%[dsuif]/, val);
                    });
                    newLogs.push(finalStr.replace(/\\n/g, ''));
                } else {
                    newLogs.push(content.replace(/['"]/g, '').replace(/f"/, '').replace(/`/, '').replace(/<<\s*std::endl/, '').trim());
                }
            }
        }
    }

    setOutputLines(prev => [...prev, ...newLogs, "[SYSTEM] Process finished."]);
    setIsRunning(false);
    setProgState(null);
  };

  const validateSyntax = (codeStr: string, lang: string) => {
    let lines = codeStr.split("\n");
    const mismatch = detectMismatch(codeStr, lang);
    if (mismatch) return { error: formatErrorMessage(lang, mismatch) };

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        const lineNum = i + 1;
        if (lang === 'python') {
            if (line.endsWith(':') === false && (line.startsWith('if ') || line.startsWith('elif ') || line.startsWith('else') || line.startsWith('def ') || line.startsWith('for ') || line.startsWith('while '))) {
                return { error: formatErrorMessage(lang, `Expected ':' at end of line ${lineNum}`, lineNum) };
            }
        }
        if (lang === 'c' || lang === 'cpp') {
            if (line && !line.startsWith('#') && !line.endsWith(';') && !line.endsWith('{') && !line.endsWith('}') && !line.startsWith('//') && !line.includes('if(') && !line.includes('for(')) {
                 if (line.length > 2 && !line.startsWith('int main')) {
                    return { error: formatErrorMessage(lang, `Expected ';' at end of statement on line ${lineNum}`, lineNum) };
                 }
            }
        }
    }

    if (lang === 'java' && !codeStr.includes("class")) return { error: formatErrorMessage(lang, "Class expected") };
    if ((lang === 'c' || lang === 'cpp') && !codeStr.includes("main")) return { error: formatErrorMessage(lang, "undefined reference to 'main'") };

    return { success: true };
  };

  const detectMismatch = (codeStr: string, current: string) => {
    const indicators: Record<string, RegExp[]> = {
        python: [/print\(/, /def\s+/, /#\s/],
        java: [/System\.out/, /public\s+class/, /String\[\]/],
        javascript: [/console\.log/, /const\s+/, /let\s+/],
        c: [/#include\s+<stdio\.h>/, /printf\(/],
        cpp: [/#include\s+<iostream>/, /std::cout/],
    };

    for (const [lang, patterns] of Object.entries(indicators)) {
        if (lang === current) continue;
        if (patterns.some((p: RegExp) => p.test(codeStr))) {
            return `Language Conflict: Using ${lang.toUpperCase()} syntax in a ${current.toUpperCase()} environment.`;
        }
    }
    return null;
  };

  const handleRunCode = () => {
    setIsBuilding(true);
    setIsRunning(false);
    setError(null);
    setAiExplanation(null);
    setOutputLines(["[SYSTEM] Initializing compilers...", "[SYSTEM] Checking syntax rules..."]);

    setTimeout(() => {
      setIsBuilding(false);
      setIsRunning(true);
      const syntaxResult = validateSyntax(code, language);
      if (syntaxResult.error) {
          setError(syntaxResult.error);
          setIsRunning(false);
          // Automatically trigger AI explanation
          handleAIExplain(syntaxResult.error.msg);
      } else {
          setOutputLines(prev => [...prev, "[SYSTEM] Execution started."]);
          executeStep({ vars: {}, lines: code.split("\n"), lineIdx: 0 }, language);
      }
    }, 1500);
  };

  const clearConsole = () => {
    setOutputLines([]);
    setError(null);
    setAiExplanation(null);
    setProgState(null);
    setIsWaitingForInput(false);
  };

  const clearEditor = () => {
    setCode("");
    setError(null);
    setAiExplanation(null);
  };

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || !progState || !pendingInputVar) return;

    const userIn = inputVal.trim();
    setOutputLines(prev => [...prev, `> ${userIn}`]); // Show user input in console
    
    // Type parsing based on original code context
    let finalValue: any = userIn;
    const currentLine = progState.lines[progState.lineIdx - 1];
    if (currentLine.includes("int(input(")) {
        finalValue = parseInt(userIn) || 0;
    } else if (currentLine.includes("float(input(")) {
        finalValue = parseFloat(userIn) || 0.0;
    } else if (!isNaN(Number(userIn)) && (currentLine.includes("scanf") || currentLine.includes("nextInt"))) {
        finalValue = Number(userIn);
    }

    const updatedVars = { ...progState.vars, [pendingInputVar]: finalValue };
    const nextState = { ...progState, vars: updatedVars };
    
    setInputVal("");
    setIsWaitingForInput(false);
    setPendingInputVar(null);
    
    // Tiny delay for realistic feel
    setTimeout(() => {
        executeStep(nextState, language);
    }, 300);
  };

  const handleAIExplain = async (errorMsg: string) => {
    // Priority: Env variable > Local storage
    const token = process.env.NEXT_PUBLIC_GEMINI_API_KEY || localStorage.getItem("GEMINI_API_KEY");
    if (!token) {
        console.warn("AI Analysis skipped: No API key found.");
        return;
    }

    setIsAIExplaining(true);
    try {
        const explanation = await explainError(code, language, errorMsg);
        setAiExplanation(explanation);
    } catch (err: any) {
        console.error("AI Analysis failed:", err.message);
    } finally {
        setIsAIExplaining(false);
    }
  };

  const onEditorDidMount = (editor: any) => {
    editorRef.current = editor;
  };

  const getMonacoLang = (lang: string) => {
    if (lang === 'python') return 'python';
    if (lang === 'java') return 'java';
    if (lang === 'javascript') return 'javascript';
    if (lang === 'c' || lang === 'cpp') return 'cpp';
    return 'plaintext';
  };

  return (
    <div className="flex flex-col h-[90vh] bg-[#0d0d12] text-white font-sans selection:bg-[#00f2ff]/30 border border-white/5 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
      {/* Activity Bar (VS Code Style) */}
      <div className="flex h-full">
        <div className="w-16 bg-[#09090d] border-r border-white/5 flex flex-col items-center py-6 gap-8">
            <div className="w-10 h-10 rounded-xl bg-[#00f2ff]/10 flex items-center justify-center text-[#00f2ff] shadow-[0_0_15px_rgba(0,242,255,0.2)]">
                <span className="text-xl font-black">CR</span>
            </div>
            <div className="flex flex-col gap-6 opacity-40">
                <span className="text-xl cursor-not-allowed hover:opacity-100 transition-opacity">📁</span>
                <span className="text-xl cursor-not-allowed hover:opacity-100 transition-opacity">🔍</span>
                <span className="text-xl cursor-not-allowed hover:opacity-100 transition-opacity">🛠️</span>
                <span className="text-xl text-[#00f2ff] opacity-100">💻</span>
            </div>
        </div>

        {/* Sidebar */}
        <div className="w-64 bg-[#111118] border-right border-white/5 flex flex-col hidden lg:flex">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-[10px] font-black uppercase tracking-[3px] text-gray-500">Explorer</h3>
                <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-gray-400">WS#1</span>
            </div>
            
            <div className="p-4 flex flex-col gap-4 overflow-y-auto custom-scrollbar">
                <div>
                    <h4 className="text-[9px] font-bold text-gray-600 uppercase mb-3 flex items-center gap-2">
                        <span className="w-1 h-1 bg-[#00f2ff] rounded-full" /> Environments
                    </h4>
                    <div className="flex flex-col gap-1">
                        {Object.keys(TEMPLATES).map(lang => {
                            const isLocked = LOCKED_LANGUAGES.includes(lang);
                            return (
                                <button
                                    key={lang}
                                    disabled={isLocked}
                                    onClick={() => {
                                        setLanguage(lang);
                                        setCode(TEMPLATES[lang]);
                                        clearConsole();
                                    }}
                                    className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-xs transition-all
                                        ${language === lang 
                                            ? "bg-[#00f2ff]/10 text-[#00f2ff] border border-[#00f2ff]/20" 
                                            : isLocked ? "opacity-30 cursor-not-allowed" : "hover:bg-white/5 text-gray-400"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="opacity-60">{lang === 'python' ? '' : lang === 'java' ? '' : lang === 'javascript' ? '' : ''}</span>
                                        <span className="capitalize font-medium">{lang}</span>
                                    </div>
                                    {isLocked && <span className="text-[10px]">🔒</span>}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-4">
                    <h4 className="text-[9px] font-bold text-gray-600 uppercase mb-3 flex items-center gap-2">
                        <span className="w-1 h-1 bg-purple-500 rounded-full" /> Module Library
                    </h4>
                    <div className="flex flex-col gap-2">
                        {MODULES.map(m => (
                            <button
                                key={m.id}
                                onClick={() => {
                                    setLanguage(m.language);
                                    setCode(m.code);
                                    clearConsole();
                                }}
                                className="group text-left p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#00f2ff]/30 transition-all active:scale-[0.98]"
                            >
                                <div className="text-[11px] font-bold text-gray-300 group-hover:text-[#00f2ff] leading-none mb-1">{m.title}</div>
                                <div className="text-[9px] text-gray-600 line-clamp-1">{m.description}</div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* Main Editor & Console Area */}
        <div className="flex-1 flex flex-col min-w-0">
            {/* Header / Tabs */}
            <div className="h-12 bg-[#111118] flex items-center justify-between px-6 border-b border-white/5">
                <div className="flex items-center gap-4">
                    <div className="px-4 h-full flex items-center border-t-2 border-[#00f2ff] bg-[#1a1a24] text-[#00f2ff] text-xs font-medium">
                       main.{language === 'python' ? 'py' : language === 'java' ? 'java' : language === 'javascript' ? 'js' : language === 'c' ? 'c' : 'cpp'}
                    </div>
                </div>
                
                <div className="flex items-center gap-3">
                    <button 
                        onClick={clearConsole}
                        className="text-[10px] font-bold text-gray-500 hover:text-white px-3 py-1.5 rounded-lg border border-white/5 hover:bg-white/5 transition-all"
                    >
                        CLEAR CONSOLE
                    </button>
                    <button 
                        onClick={clearEditor}
                        className="text-[10px] font-bold text-red-500 hover:text-red-400 px-3 py-1.5 rounded-lg border border-red-500/10 hover:bg-red-500/5 transition-all"
                    >
                        RESET EDITOR
                    </button>
                    <button
                        onClick={handleRunCode}
                        disabled={isBuilding || isRunning}
                        className={`group px-6 py-1.5 rounded-lg font-black text-[10px] tracking-widest uppercase transition-all flex items-center gap-3
                            ${isBuilding || isRunning
                                ? "bg-gray-800 text-gray-500 cursor-wait"
                                : "bg-[#00f2ff] text-black hover:bg-white hover:shadow-[0_0_25px_rgba(0,242,255,0.4)] active:scale-95"
                            }`}
                    >
                        {isBuilding ? "BUILDING..." : isRunning ? "RUNNING..." : (
                            <>
                                <span className="group-hover:translate-x-0.5 transition-transform">EXECUTE SYSTEM</span>
                                <span className="text-base text-black/50 leading-none">▶</span>
                            </>
                        )}
                    </button>
                </div>
            </div>

            <div className="flex-1 flex flex-col lg:flex-row min-h-0 bg-[#1a1a24]">
                {/* Code Editor */}
                <div className="flex-[3] relative border-r border-white/5">
                    <MonacoEditor
                        height="100%"
                        language={getMonacoLang(language)}
                        theme="vs-dark"
                        value={code}
                        onChange={(val) => setCode(val || "")}
                        onMount={onEditorDidMount}
                        loading={
                            <div className="flex flex-col items-center justify-center h-full bg-[#1a1a24] text-[#00f2ff] animate-pulse">
                                <div className="w-8 h-8 border-4 border-[#00f2ff]/20 border-t-[#00f2ff] rounded-full animate-spin mb-4" />
                                <span className="text-[10px] font-black uppercase tracking-[5px]">Initializing Subsystems...</span>
                            </div>
                        }
                        options={{
                            minimap: { enabled: true },
                            fontSize: 14,
                            scrollBeyondLastLine: false,
                            automaticLayout: true,
                            padding: { top: 20 },
                            fontFamily: "'Fira Code', monospace",
                            cursorSmoothCaretAnimation: "on",
                            smoothScrolling: true,
                            lineNumbersMinChars: 3,
                            renderLineHighlight: "all"
                        }}
                    />
                </div>

                {/* Console */}
                <div className="flex-[2] flex flex-col bg-[#09090d] border-l border-black">
                    <div className="p-4 border-b border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                             <div className="w-1.5 h-1.5 rounded-full bg-[#00f2ff] shadow-[0_0_8px_#00f2ff]" />
                             <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">Compiler Output</span>
                        </div>
                        <span className="text-[9px] font-mono text-gray-600">localhost:8080</span>
                    </div>
                    
                    <div className="flex-1 p-6 font-mono text-[11px] overflow-y-auto custom-scrollbar leading-relaxed">
                        {error ? (
                            <div className="animate-in slide-in-from-top-4 duration-500 flex flex-col gap-4">
                                <div className="text-red-500 bg-red-500/10 p-4 rounded-xl border border-red-500/20 whitespace-pre-wrap">
                                    <div className="font-black mb-1">!! {error.type}</div>
                                    {error.msg}
                                </div>
                                
                                {isAIExplaining && (
                                    <div className="flex items-center justify-center gap-3 py-4 text-purple-400 animate-pulse">
                                        <div className="w-4 h-4 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Generating AI Insights...</span>
                                    </div>
                                )}

                                {aiExplanation && (
                                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 bg-white/5 border border-white/10 rounded-xl p-5 overflow-hidden shadow-[0_0_30px_rgba(168,85,247,0.1)]">
                                        <div className="flex items-center gap-2 mb-3">
                                            <span className="text-sm">🤖</span>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-[#00f2ff]">AI Diagnosis</span>
                                        </div>
                                        <div className="text-gray-300 text-[11px] leading-relaxed prose prose-invert prose-xs max-w-none">
                                            <div dangerouslySetInnerHTML={{ __html: aiExplanation.replace(/\n/g, '<br/>').replace(/```(.*?)```/gs, '<pre class="bg-black/50 p-3 rounded-lg my-2 font-mono scrollbar-hide overflow-x-auto">$1</pre>') }} />
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : outputLines.length > 0 ? (
                            <div className="flex flex-col gap-1.5">
                                {outputLines.map((line, i) => (
                                    <div key={i} className={`
                                        ${line.startsWith('[SYSTEM]') ? 'text-gray-500 italic text-[10px]' : line.startsWith('>') ? 'text-[#00f2ff]/60' : 'text-[#00f2ff]'}
                                        animate-in fade-in slide-in-from-left-2 duration-300
                                    `} style={{ animationDelay: `${i * 50}ms` }}>
                                        {line}
                                    </div>
                                ))}
                                
                                {isWaitingForInput && (
                                    <form onSubmit={handleInputSubmit} className="flex items-center gap-2 mt-1 animate-in fade-in duration-300">
                                        <span className="text-[#00f2ff] font-bold">❯</span>
                                        <input 
                                            autoFocus
                                            type="text"
                                            value={inputVal}
                                            onChange={(e) => setInputVal(e.target.value)}
                                            className="bg-transparent border-none outline-none text-white flex-1 caret-[#00f2ff] font-mono"
                                            autoComplete="off"
                                        />
                                    </form>
                                )}

                                {isBuilding && (
                                    <div className="mt-2 flex items-center gap-3 text-gray-600 animate-pulse">
                                        <div className="w-3 h-3 border border-white/20 border-t-[#00f2ff] rounded-full animate-spin" />
                                        Linking dependencies...
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center opacity-10">
                                <div className="text-6xl mb-4">🖥️</div>
                                <div className="text-xs font-black uppercase tracking-[5px]">Console Offline</div>
                            </div>
                        )}
                        
                        {!isBuilding && !isRunning && !error && (
                            <div className="mt-4 flex items-center gap-3">
                                <span className="text-gray-600">user@coderealm:~$</span>
                                <span className="w-2 h-4 bg-[#00f2ff] animate-pulse" />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #222;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #333;
        }
        .monaco-editor, .monaco-editor-background, .monaco-editor .inputarea.ime-input {
          background-color: #1a1a24 !important;
        }
      `}</style>
    </div>
  );
}

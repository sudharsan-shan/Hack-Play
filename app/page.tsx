"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { signup } from "@/lib/api";

const characters = [
  { id: "explorer", label: "Explorer", image: "/characters/explorer.png" },
  { id: "strategist", label: "Strategist", image: "/characters/strategist.png" },
  { id: "dreamer", label: "Dreamer", image: "/characters/dreamer.png" },
  { id: "realist", label: "Realist", image: "/characters/realist.png" },
];

const features = [
  {
    icon: "💻",
    title: "Learn Multiple Languages",
    description: "Master Python, Java, C++, HTML, and more",
  },
  {
    icon: "🧠",
    title: "Algorithms & Data Structures",
    description: "Build problem-solving skills for interviews",
  },
  {
    icon: "🌐",
    title: "Web Development",
    description: "Create interactive websites from scratch",
  },
  {
    icon: "🏆",
    title: "XP, Levels & Leaderboards",
    description: "Level up your coding skills and compete with friends",
  },
];

export default function Home() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [character, setCharacter] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 🔒 Auto-redirect if already logged in
  useEffect(() => {
    const storedUser = localStorage.getItem("codequest-user");
    if (storedUser) {
      router.replace("/dashboard");
    } else {
      setChecking(false);
    }
  }, [router]);

  if (checking) return null; // prevent flicker

  const canStart = Boolean(name && email && password && character);

  const handleStart = async () => {
    if (!canStart || loading) return;

    setLoading(true);
    setError(null);

    try {
      const streak = 1;
      const { user_id } = await signup(email, password, name, character!, streak);

      // Store user data in localStorage
      const user = {
        user_id,
        name,
        email,
        character: character!,
        xp: 0,
        streak: 1,
        lastLoginDate: new Date().toISOString(),
      };

      localStorage.setItem("codequest-user", JSON.stringify(user));
      router.push("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to create account"
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#13072E] via-[#2A1454] to-[#0A0514] flex items-center justify-center px-4 md:px-6 py-8 md:py-12 font-sans overflow-hidden">

      {/* Decorative background blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT COLUMN: Value Proposition & Features */}
          <div className="space-y-10 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
                Learn Coding <br /> Through
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-green-400 to-blue-500 pb-2">
                  Interactive Modules
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-xl">
                Master programming skills by playing engaging coding games. Earn XP, level up, build streaks, and compete on leaderboards, all while learning Python, Java, C++, HTML, and Web Development.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{feature.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-white mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-gray-300">
              <div className="flex items-center gap-2"><span className="text-yellow-400">⭐</span> Earn XP & Level Up</div>
              <div className="flex items-center gap-2"><span className="text-orange-400">🔥</span> Build Streaks</div>
              <div className="flex items-center gap-2"><span className="text-green-400">💻</span> Interactive Learning</div>
            </div>
          </div>

          {/* RIGHT COLUMN: Glassmorphism Sign Up Form */}
          <div className="w-full max-w-xl lg:max-w-none mx-auto">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">

              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-black text-white mb-2">Code Quest</h2>
                <p className="text-gray-300">Start your coding journey today</p>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm flex items-center gap-3">
                  <span className="text-xl">⚠️</span>
                  {error}
                </div>
              )}

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1 ml-1">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-5 py-4 rounded-xl bg-black/20 border border-white/10 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50 transition-all shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1 ml-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-5 py-4 rounded-xl bg-black/20 border border-white/10 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50 transition-all shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1 ml-1">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Choose a secure password"
                    className="w-full px-5 py-4 rounded-xl bg-black/20 border border-white/10 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400/50 transition-all shadow-inner"
                  />
                  <p className="mt-2 ml-1 text-xs text-gray-400">This is just for this device; do not reuse important passwords.</p>
                </div>

                <div className="pt-4">
                  <h3 className="text-sm font-bold mb-4 text-center text-gray-300 tracking-wider uppercase">Choose Your Character</h3>
                  <div className="grid grid-cols-2 gap-3 md:gap-4 mb-2">
                    {characters.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setCharacter(c.id)}
                        className={`
                          relative overflow-hidden rounded-2xl p-3 md:p-4 flex flex-col items-center gap-3 transition-all duration-300
                          ${character === c.id
                            ? "bg-purple-500/20 border-2 border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.4)] scale-[1.02]"
                            : "bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/30"
                          }
                        `}
                      >
                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden bg-black/30 flex items-center justify-center p-2">
                          <Image
                            src={c.image}
                            alt={c.label}
                            width={80}
                            height={80}
                            className="object-contain drop-shadow-lg"
                          />
                        </div>
                        <span className={`font-bold text-sm md:text-base ${character === c.id ? 'text-white' : 'text-gray-300'}`}>
                          {c.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleStart}
                  disabled={!canStart || loading}
                  className={`
                    w-full mt-6 py-4 rounded-xl font-bold text-lg transition-all duration-300 flex justify-center items-center gap-2
                    ${canStart && !loading
                      ? "bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 text-white shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                      : "bg-black/20 border border-white/5 text-gray-500 cursor-not-allowed"
                    }
                  `}
                >
                  {loading ? (
                    <span className="flex items-center gap-2"><span className="animate-spin">⚙️</span> Creating Account...</span>
                  ) : (
                    "Start Adventure 🚀"
                  )}
                </button>

                <div className="text-center mt-6">
                  <p className="text-sm text-gray-400">
                    Already have an account?{" "}
                    <Link href="/login" className="text-green-400 hover:text-green-300 font-bold transition-colors">
                      Sign in
                    </Link>
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
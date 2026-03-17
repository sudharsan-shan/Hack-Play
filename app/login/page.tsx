"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { login, getProfile } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [checking, setChecking] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 🔒 Auto-redirect if already logged in
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("codequest-user");
      if (storedUser) {
        router.replace("/dashboard");
      } else {
        setChecking(false);
      }
    } catch (err) {
      console.error("Auth check error:", err);
      setChecking(false);
    }
  }, [router]);

  const canLogin = Boolean(email && password);

  const handleLogin = async () => {
    if (!canLogin || loading) return;

    setLoading(true);
    setError(null);

    try {
      // Call the backend login API
      const response = await login(email, password);

      // Try to fetch the full user profile
      let profile;
      try {
        profile = await getProfile(response.user_id);
      } catch (profileErr) {
        console.warn("Profile not found, using defaults:", profileErr);
        profile = null;
      }

      // Store user data in localStorage
      const user = {
        user_id: response.user_id,
        name: profile?.username || "Player",
        email: profile?.email || email,
        character: profile?.character || "explorer",
        xp: profile?.xp || 0,
        streak: profile?.streak || 1,
        lastLoginDate: new Date().toISOString(),
      };

      localStorage.setItem("codequest-user", JSON.stringify(user));

      // Login successful - redirect to dashboard
      router.replace("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to login"
      );
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-[#13072E] flex items-center justify-center">
        <div className="animate-spin text-4xl">⚙️</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#13072E] via-[#2A1454] to-[#0A0514] flex items-center justify-center px-4 md:px-6 py-12 relative overflow-hidden font-sans">

      {/* Decorative background blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md animate-fade-in relative z-10">

        {/* Glassmorphism Container */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 md:p-12 rounded-3xl shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">

          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight">
              Welcome <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">Back</span>
            </h1>
            <p className="text-gray-300 text-lg">
              Sign in to continue your code quest
            </p>
          </div>

          {error && (
            <div className="mb-8 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm flex items-center gap-3">
              <span className="text-xl">⚠️</span>
              {error}
            </div>
          )}

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2 ml-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-5 py-4 rounded-xl bg-black/20 border border-white/10 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50 transition-all shadow-inner"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && canLogin) {
                    handleLogin();
                  }
                }}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2 ml-1">
                <label className="block text-sm font-medium text-gray-300">Password</label>
                <Link href="#" className="text-xs text-green-400 hover:text-green-300 transition-colors">Forgot password?</Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-5 py-4 rounded-xl bg-black/20 border border-white/10 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400/50 transition-all shadow-inner"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && canLogin) {
                    handleLogin();
                  }
                }}
              />
            </div>

            <button
              onClick={handleLogin}
              disabled={!canLogin || loading}
              className={`
                w-full mt-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 flex justify-center items-center gap-2
                ${canLogin && !loading
                  ? "bg-green-500 hover:bg-green-400 text-black shadow-[0_0_20px_rgba(74,222,128,0.3)] hover:shadow-[0_0_25px_rgba(74,222,128,0.5)] scale-100 hover:scale-[1.02] active:scale-[0.98]"
                  : "bg-black/20 border border-white/5 text-gray-500 cursor-not-allowed"
                }
              `}
            >
              {loading ? (
                <span className="flex items-center gap-2"><span className="animate-spin">⚙️</span> Signing In...</span>
              ) : (
                <>Sign In 🚀</>
              )}
            </button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-400">
              Don't have an account?{" "}
              <Link href="/" className="text-green-400 hover:text-green-300 font-bold transition-all hover:underline underline-offset-4">
                Start Adventure
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
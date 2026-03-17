"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";

const CodeEditorSimulator = dynamic(
  () => import("@/components/CodeEditorSimulator"),
  { 
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-[#0d0d12] rounded-3xl border border-white/5 animate-pulse">
        <div className="w-12 h-12 border-4 border-[#00f2ff]/20 border-t-[#00f2ff] rounded-full animate-spin mb-4" />
        <p className="text-[#00f2ff] font-black uppercase tracking-[5px] text-xs">Loading Editor Environment...</p>
      </div>
    )
  }
);

export default function CodeEditorPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("codequest-user");
    if (!storedUser) {
      router.replace("/");
    } else {
      setChecking(false);
    }
  }, [router]);

  if (checking) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-sky-500/20 border-t-sky-500 rounded-full animate-spin" />
          <p className="text-sky-400 font-bold animate-pulse">Verifying Session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-[#020617]">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <CodeEditorSimulator />
      </main>
    </div>
  );
}


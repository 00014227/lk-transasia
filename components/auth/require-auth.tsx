"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { getAuthSnapshot } from "@/lib/auth";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const snapshot = useSyncExternalStore(
    subscribe,
    getAuthSnapshot,
    () => "missing:guest",
  );
  const hasPassword = snapshot.startsWith("ready:");
  const isAuthenticated = snapshot.endsWith(":auth");

  useEffect(() => {
    if (!hasPassword) {
      router.replace("/setup-password");
      return;
    }

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }
  }, [hasPassword, isAuthenticated, router]);

  if (!hasPassword || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="rounded-full border border-white/70 bg-white/80 px-5 py-2 text-sm font-semibold tracking-[0.24em] text-slate-600 uppercase shadow-[0_16px_40px_rgba(16,35,48,0.08)]">
          Проверка доступа
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

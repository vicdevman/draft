"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Re-fetches the page while a run is in progress. */
export function RunWatcher({ active }: { active: boolean }) {
  const router = useRouter();
  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => router.refresh(), 5000);
    return () => window.clearInterval(timer);
  }, [active, router]);
  return null;
}

"use client";

import { useState } from "react";
import { Bell, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function SubscribeButton({
  className,
  label = "Subscribe — it's free",
}: {
  className?: string;
  label?: string;
}) {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setSubscribed((value) => !value)}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-[13px] font-semibold transition-all",
        subscribed
          ? "border border-border-strong bg-surface text-foreground"
          : "bg-foreground text-background hover:opacity-90",
        className,
      )}
      aria-pressed={subscribed}
    >
      {subscribed ? <Check className="size-4 text-success" /> : <Bell className="size-4" />}
      {subscribed ? "Subscribed · manage in settings" : label}
    </button>
  );
}

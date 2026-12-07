"use client";

import { buttonClass } from "@/lib/button-class";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-start justify-center px-5">
      <h1 className="font-serif text-[40px]">Something went wrong.</h1>
      <p className="mb-5 mt-2 text-[13.5px] text-muted-foreground">Please try again in a moment.</p>
      <button type="button" onClick={reset} className={buttonClass()}>Try again</button>
    </div>
  );
}

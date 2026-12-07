import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { applyUnsubscribe } from "@/shared/unsubscribe";
import { buttonClass } from "@/lib/button-class";

export const metadata: Metadata = { title: "Unsubscribe", robots: { index: false } };

type Search = { token?: string; done?: string };

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<Search> }) {
  const { token, done } = await searchParams;

  // A button, not an automatic action: mail scanners open links.
  async function confirm() {
    "use server";
    const result = await applyUnsubscribe(token ?? "");
    redirect(`/unsubscribe?done=${result ? "ok" : "invalid"}`);
  }

  return (
    <div className="mx-auto w-full max-w-md px-5 py-20">
      <h1 className="font-serif text-[36px] leading-tight">Email preferences</h1>
      {done ? (
        <p className="mt-4 text-[14px] text-muted-foreground">
          {done === "ok" ? "Done. You will not receive those emails any more." : "That link is not valid."}
        </p>
      ) : token ? (
        <form action={confirm} className="mt-4 space-y-4">
          <p className="text-[14px] text-muted-foreground">Confirm that you want to stop these emails.</p>
          <button type="submit" className={buttonClass()}>Unsubscribe</button>
        </form>
      ) : (
        <p className="mt-4 text-[14px] text-muted-foreground">Use the unsubscribe link in one of our emails.</p>
      )}
    </div>
  );
}

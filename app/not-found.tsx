import Link from "next/link";
import { buttonClass } from "@/lib/button-class";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-start justify-center px-5">
      <h1 className="font-serif text-[40px]">Not found.</h1>
      <p className="mb-5 mt-2 text-[13.5px] text-muted-foreground">This page does not exist, or it is private.</p>
      <Link href="/" className={buttonClass()}>Go home</Link>
    </div>
  );
}

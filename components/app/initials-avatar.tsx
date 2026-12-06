import { cn } from "@/lib/utils";

export function InitialsAvatar({
  initials,
  name,
  size = "md",
  className,
}: {
  initials: string;
  name?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "size-7 text-[10px]",
    md: "size-9 text-[11px]",
    lg: "size-12 text-[13px]",
  };

  return (
    <span
      title={name}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface-sunken font-semibold tracking-wide text-foreground",
        sizes[size],
        className,
      )}
    >
      {initials}
    </span>
  );
}

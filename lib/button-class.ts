import { cn } from "@/lib/utils";

const styles = {
  primary: "bg-foreground text-background hover:opacity-90",
  secondary: "border border-border-strong bg-surface text-foreground hover:bg-accent",
  danger: "border border-destructive/40 bg-surface text-destructive hover:bg-destructive/10",
};

export type ButtonVariant = keyof typeof styles;

export const buttonClass = (variant: ButtonVariant = "primary", className?: string) =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-[12.5px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
    styles[variant],
    className,
  );

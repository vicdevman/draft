export function EmptyState({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-border-strong bg-surface/50 p-8 text-center sm:p-10">
      <p className="font-serif text-[24px] text-foreground">{title}</p>
      <div className="mx-auto mt-2 flex max-w-md flex-col items-center gap-4 text-[13px] leading-relaxed text-muted-foreground">
        {children}
      </div>
    </div>
  );
}

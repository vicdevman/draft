export function LegalPage({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <article className="mx-auto w-full max-w-2xl px-5 py-14 sm:px-8">
      <h1 className="font-serif text-[40px] leading-tight tracking-[-0.025em]">{title}</h1>
      <p className="mt-2 text-[12px] text-faint-foreground">Beta version.</p>
      {sections.map(([heading, body]) => (
        <section key={heading} className="mt-8">
          <h2 className="text-[16px] font-semibold">{heading}</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{body}</p>
        </section>
      ))}
    </article>
  );
}

const FEATURES = [
  {
    title: "State machines, not GIFs",
    body: "Every generation ships a real Rive state machine — idle, hover, press, error states wired to inputs your code can drive.",
  },
  {
    title: "Production-ready .riv",
    body: "Drop the output into iOS, Android, web or Unity with the Rive runtime. Vector-sharp at any size, kilobytes not megabytes.",
  },
  {
    title: "Iterate in words",
    body: "\"Make the bounce snappier.\" Rivet regenerates from your prompt history so every version is diffable and reversible.",
  },
] as const;

export function Features() {
  return (
    <section className="mx-auto grid max-w-5xl gap-4 px-6 py-16 sm:grid-cols-3">
      {FEATURES.map((f) => (
        <article
          key={f.title}
          className="rounded-2xl border border-border-subtle bg-surface p-6 text-left"
        >
          <h3 className="mb-2 font-semibold">{f.title}</h3>
          <p className="text-sm leading-relaxed text-fg-muted">{f.body}</p>
        </article>
      ))}
    </section>
  );
}

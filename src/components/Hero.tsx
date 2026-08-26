import { RiveDemo } from "./RiveDemo";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 pt-24 pb-16 text-center">
      <p className="rounded-full border border-border-subtle bg-surface px-4 py-1.5 font-mono text-sm text-fg-muted">
        prompt → .riv with state machines
      </p>
      <h1 className="text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
        Your app deserves{" "}
        <span className="text-primary">living</span> interfaces
      </h1>
      <p className="max-w-xl text-lg text-fg-muted text-balance">
        Rivet turns plain descriptions into interactive Rive animations —
        rigged, state-machined, production-ready. No motion-design team
        required.
      </p>
      <RiveDemo />
    </section>
  );
}

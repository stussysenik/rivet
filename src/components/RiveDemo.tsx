"use client";

import { useRive } from "@rive-app/react-canvas";

export function RiveDemo() {
  const { rive, RiveComponent } = useRive({
    src: "https://cdn.rive.app/animations/vehicles.riv",
    autoplay: true,
    stateMachines: "bumpy",
  });

  return (
    <button
      type="button"
      aria-label="Play interactive Rive demo — click the vehicle"
      onClick={() => rive?.play()}
      className="group relative block w-full max-w-2xl overflow-hidden rounded-2xl border border-border-subtle bg-surface cursor-pointer"
    >
      <RiveComponent className="h-auto w-full" />
      <span className="pointer-events-none absolute right-4 bottom-4 rounded-full bg-bg/70 px-3 py-1 font-mono text-xs text-fg-muted">
        live · click me
      </span>
    </button>
  );
}

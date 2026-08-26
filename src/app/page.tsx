import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Waitlist } from "@/components/Waitlist";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Features />
      <Waitlist />
      <footer className="border-t border-border-subtle px-6 py-8 text-center font-mono text-xs text-fg-muted">
        rivet · built with rive mcp
      </footer>
    </main>
  );
}

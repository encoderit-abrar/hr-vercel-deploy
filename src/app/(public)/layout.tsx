import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";
import ConditionalChrome from "./components/ConditionalChrome";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ autoRaf: true, lerp: 0.02, duration: 1.0 }}>
      <main className="min-h-screen">
        <ConditionalChrome>{children}</ConditionalChrome>
      </main>
    </ReactLenis>
  );
}

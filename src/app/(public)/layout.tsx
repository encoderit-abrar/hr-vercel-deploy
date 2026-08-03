import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";
import ConditionalChrome from "./components/ConditionalChrome";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ autoRaf: true }}>
      <main className="min-h-screen">
        <ConditionalChrome>{children}</ConditionalChrome>
      </main>
    </ReactLenis>
  );
}

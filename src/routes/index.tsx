import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
// Importă aici logica ta de Three.js sau componentele jocului de trial bike, de exemplu:
// import { initTrialBikeGame } from "@/game/trialBike";

export const Route = createFileRoute("/")({
  component: GamePage,
});

function GamePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Aici apelezi funcția de inițializare a jocului tău Three.js
    // Exemplu: const cleanup = initTrialBikeGame(containerRef.current);
    // return () => cleanup?.();
  }, []);

  return (
    <main className="w-screen h-screen overflow-hidden bg-black flex items-center justify-center">
      <div ref={containerRef} id="game-container" className="w-full h-full" />
    </main>
  );
}
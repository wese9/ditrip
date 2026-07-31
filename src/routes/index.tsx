import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: GamePage,
});

function GamePage() {
  return (
    <main className="w-screen h-screen bg-black flex items-center justify-center text-white">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Motorul funcționează!</h1>
        <p className="text-sm opacity-70">Aici va rula jocul tău în Three.js.</p>
      </div>
    </main>
  );
}
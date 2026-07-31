import { createFileRoute } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import { Suspense } from "react";
import TrialGame from "@/components/TrialGame";

export const Route = createFileRoute("/")({
  component: Index,
});

function Loading() {
  return (
    <div className="w-screen h-screen bg-black flex items-center justify-center text-white">
      Loading...
    </div>
  );
}

function Index() {
  return (
    <main className="w-screen h-screen overflow-hidden bg-black">
      <ClientOnly fallback={<Loading />}>
        <Suspense fallback={<Loading />}>
          <TrialGame />
        </Suspense>
      </ClientOnly>
    </main>
  );
}
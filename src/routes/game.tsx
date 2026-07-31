import { createFileRoute, Link } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const TrialGame = lazy(() => import("@/components/TrialGame"));

export const Route = createFileRoute("/game")({
  head: () => ({
    meta: [
      { title: "Trial Apuseni — joc de bicicletă 2.5D | DiTrip" },
      {
        name: "description",
        content:
          "Joc web 2.5D inspirat de vechile jocuri Flash de trial: 10 niveluri hardcore prin Munții Apuseni, cu vaci, urși și Dacii abandonate.",
      },
      { property: "og:title", content: "Trial Apuseni — joc de bicicletă 2.5D | DiTrip" },
      {
        property: "og:description",
        content: "Zece niveluri de trial pe bicicletă în Apuseni. Se joacă direct în browser.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GamePage,
});

function Placeholder() {
  return (
    <div className="sketch-border flex h-[62vh] min-h-[380px] items-center justify-center bg-[#e6cdbd]">
      <span className="font-label text-xs uppercase opacity-60">Se încarcă traseul…</span>
    </div>
  );
}

function GamePage() {
  return (
    <div className="p-4 pb-10 sm:p-6">
      <h1 className="font-headline mb-1 border-b-4 border-charcoal/10 pb-2 text-3xl font-bold">
        Trial Apuseni
      </h1>
      <p className="font-label mb-5 text-xs italic opacity-60">
        Zece niveluri. Primul e deja greu. Succes.
      </p>

      <ClientOnly fallback={<Placeholder />}>
        <Suspense fallback={<Placeholder />}>
          <TrialGame />
        </Suspense>
      </ClientOnly>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="sketch-border bg-white/40 p-4">
          <h2 className="font-headline mb-2 text-sm font-bold">Comenzi</h2>
          <ul className="font-body space-y-1 text-sm">
            <li>• W / ↑ — accelerezi</li>
            <li>• S / ↓ — frânezi și mergi în spate</li>
            <li>• A / ← — ridici roata din față</li>
            <li>• D / → — te apleci înainte</li>
            <li>• R — restart rapid</li>
          </ul>
        </div>
        <div className="sketch-border bg-white/40 p-4">
          <h2 className="font-headline mb-2 text-sm font-bold">Reguli</h2>
          <p className="font-body text-sm opacity-80">
            Nivelul următor se deblochează doar după ce îl termini pe cel curent. Dacă atingi
            pământul cu casca sau cazi în prăpastie, o iei de la capăt.
          </p>
          <Link to="/ajutor" className="font-label mt-3 inline-block border-2 border-charcoal px-3 py-1 text-[10px]">
            ÎNAPOI LA AJUTOR
          </Link>
        </div>
      </div>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/ajutor")({
  head: () => ({
    meta: [
      { title: "Ajutor și Siguranță pe Traseu | DiTrip" },
      {
        name: "description",
        content:
          "Sfaturi de siguranță pentru cicloturism în Transilvania: apel 112, echipament minim, verificarea vremii, reguli de teren și întrebări frecvente.",
      },
      { property: "og:title", content: "Ajutor și Siguranță pe Traseu | DiTrip" },
      {
        property: "og:description",
        content:
          "Ce faci în caz de urgență, ce echipament îți trebuie și cum citești corect informațiile din ghidurile DiTrip.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Ajutor,
});

const faqs = [
  {
    q: "Sunt traseele marcate pe teren?",
    a: "Nu neapărat. Multe dintre trasee sunt drumuri forestiere sau de exploatare, fără marcaj turistic. Folosește harta din ghid și o aplicație de navigație offline.",
  },
  {
    q: "Ce fac dacă nu am semnal la telefon?",
    a: "Apelul la 112 funcționează și pe rețeaua altui operator. Descarcă harta zonei offline înainte de plecare și spune-i cuiva traseul și ora estimată de întoarcere.",
  },
  {
    q: "Cât de exacte sunt distanțele și elevațiile?",
    a: "Sunt valori estimative, măsurate pe traseul parcurs de noi. Diferențele de câțiva kilometri sau zeci de metri sunt normale, în funcție de variantele de drum alese.",
  },
  {
    q: "Traseele sunt potrivite pentru bicicletă de șosea?",
    a: "În general nu. Majoritatea sunt gravel sau MTB. Verifică descrierea etapelor: acolo notăm porțiunile de asfalt, pietriș sau potecă.",
  },
  {
    q: "De ce linkul Google Maps este pe modul „pe jos”?",
    a: "Google Maps nu are trasee de bicicletă în România, iar modul pietonal respectă cel mai fidel drumurile forestiere din ghid.",
  },
  {
    q: "Pot adăuga și eu un ghid?",
    a: "Da, prin butonul „+ Ghid nou” din antet. Publicarea necesită o parolă de acces, pentru a păstra calitatea informațiilor.",
  },
];

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

function Ajutor() {
  return (
    <div className="p-6 pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      <h1 className="font-headline mb-2 border-b-4 border-charcoal/10 pb-2 text-3xl font-bold">
        Ajutor & Siguranță
      </h1>
      <p className="font-label mb-8 text-xs italic opacity-60">
        Citește înainte de a pleca pe traseu.
      </p>

      <section className="sketch-border mb-8 rotate-[-0.6deg] bg-white/60 p-5 shadow-[4px_4px_0_rgba(0,0,0,0.1)]">
        <div className="mb-3 flex items-center gap-2 text-terracotta">
          <Icon name="emergency" />
          <h2 className="font-headline text-lg font-bold">Urgențe: sună la 112</h2>
        </div>
        <ul className="font-body space-y-2 text-sm">
          <li>• 112 este gratuit și funcționează chiar și fără cartelă sau pe rețeaua altui operator.</li>
          <li>• Salvamont: cere operatorului 112 legătura cu echipa județeană din zona în care te afli.</li>
          <li>• Transmite coordonatele GPS din telefon, nu doar numele traseului.</li>
          <li>• Rămâi pe loc dacă ești rănit și fă-te vizibil (haină colorată, lanternă).</li>
        </ul>
      </section>

      <section className="mb-8 grid gap-6 md:grid-cols-2">
        <div className="sketch-border rotate-[0.5deg] bg-white/40 p-5">
          <h2 className="font-headline mb-3 text-base font-bold">Înainte de plecare</h2>
          <ul className="font-body space-y-2 text-sm">
            <li>• Verifică prognoza — vremea în munți se schimbă în mai puțin de o oră.</li>
            <li>• Descarcă harta offline a zonei.</li>
            <li>• Spune-i cuiva ruta și ora estimată de întoarcere.</li>
            <li>• Pleacă devreme: calculează întoarcerea înainte de apus.</li>
          </ul>
        </div>
        <div className="sketch-border rotate-[-0.4deg] bg-white/40 p-5">
          <h2 className="font-headline mb-3 text-base font-bold">Echipament minim</h2>
          <ul className="font-body space-y-2 text-sm">
            <li>• Cască, kit de pană, cameră de rezervă, pompă și multi-tool.</li>
            <li>• Minim 2 litri de apă și mâncare pentru toată tura.</li>
            <li>• Jachetă de vânt/ploaie și o sursă de lumină.</li>
            <li>• Baterie externă pentru telefon și trusă mică de prim ajutor.</li>
          </ul>
        </div>
      </section>

      <section className="sketch-border graph-paper mb-8 bg-white/30 p-5">
        <h2 className="font-headline mb-3 text-base font-bold">Cum citești un ghid DiTrip</h2>
        <ul className="font-body space-y-2 text-sm">
          <li>• Distanța și elevația sunt estimative, măsurate pe teren.</li>
          <li>• „Jurnal de etapă” împarte traseul în segmente, cu km și diferență de nivel.</li>
          <li>• Butonul „Navigare Google Maps” deschide întregul traseu cu puncte intermediare, pe modul pietonal.</li>
          <li>• Linkul din „Logistica de start” te duce de la tine până la parcarea de plecare.</li>
        </ul>
      </section>

      <section className="sketch-border mb-8 rotate-[0.4deg] bg-white/50 p-5">
        <h2 className="font-headline mb-2 text-base font-bold">Pauză: Trial Apuseni</h2>
        <p className="font-body mb-3 text-sm opacity-80">
          Un joc 2.5D de trial pe bicicletă, cu zece niveluri prin Apuseni — vaci pe drum, Dacii
          abandonate și urși adormiți. Se joacă direct în browser.
        </p>
        <Link
          to="/game"
          className="font-label inline-block border-2 border-charcoal bg-charcoal px-4 py-2 text-xs text-parchment"
        >
          JOACĂ TRIAL APUSENI
        </Link>
      </section>

      <section className="mb-8">

        <h2 className="font-headline mb-4 border-b border-charcoal/10 pb-1 text-sm uppercase tracking-widest opacity-60">
          Întrebări frecvente
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {faqs.map((f) => (
            <div key={f.q} className="sketch-border bg-white/40 p-4">
              <h3 className="font-headline mb-1 text-sm font-bold">{f.q}</h3>
              <p className="font-body text-sm opacity-80">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-charcoal/10 pt-5">
        <h2 className="font-label mb-2 text-[10px] uppercase tracking-widest opacity-60">
          Notă legală
        </h2>
        <p className="font-body text-xs opacity-70">
          Informațiile din DiTrip sunt oferite ca atare, cu titlu informativ. Starea drumurilor,
          marcajele și accesul se pot schimba oricând. Fiecare participant pedalează pe propria
          răspundere; autorii ghidurilor nu răspund pentru accidente, pagube sau decizii luate pe
          traseu. Respectă proprietatea privată, ariile protejate și nu lăsa deșeuri în urmă.
        </p>
        <Link to="/" className="font-label mt-4 inline-block border-2 border-charcoal px-4 py-2 text-xs">
          ÎNAPOI LA TRASEE
        </Link>
      </section>
    </div>
  );
}

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  useNavigate,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { routes } from "../lib/routes-data";
import { getLastRouteId } from "../lib/guide-data";
import { ensureCustomGuidesRegistered } from "../lib/custom-guides";
import { NewGuideDialog } from "../components/NewGuideDialog";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6">
      <div className="sketch-border max-w-md bg-white/60 p-8 text-center">
        <h1 className="font-headline text-5xl font-bold">404</h1>
        <h2 className="font-headline mt-4 text-xl font-bold">Filă lipsă din jurnal</h2>
        <p className="font-body mt-2 text-sm opacity-70">
          Pagina căutată nu există sau a fost mutată.
        </p>
        <Link
          to="/"
          className="font-label mt-6 inline-flex border-2 border-charcoal px-4 py-2 text-xs"
        >
          Înapoi la trasee
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6">
      <div className="sketch-border max-w-md bg-white/60 p-8 text-center">
        <h1 className="font-headline text-xl font-bold">Pagina nu s-a încărcat</h1>
        <p className="font-body mt-2 text-sm opacity-70">Încearcă din nou sau revino la trasee.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="font-label border-2 border-charcoal bg-charcoal px-4 py-2 text-xs text-parchment"
          >
            Reîncearcă
          </button>
          <a href="/" className="font-label border-2 border-charcoal px-4 py-2 text-xs">
            Acasă
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "author", content: "DiTrip" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Trasee Cicloturism | DiTrip" },
      { property: "og:title", content: "Trasee Cicloturism | DiTrip" },
      { name: "twitter:title", content: "Trasee Cicloturism | DiTrip" },
      { name: "description", content: "Ghid de cicloturism în Transilvania: trasee cu distanță, elevație și note de teren din jurnalul exploratorului." },
      { property: "og:description", content: "Ghid de cicloturism în Transilvania: trasee cu distanță, elevație și note de teren din jurnalul exploratorului." },
      { name: "twitter:description", content: "Ghid de cicloturism în Transilvania: trasee cu distanță, elevație și note de teren din jurnalul exploratorului." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/72c2ad8e-eeeb-45b4-bb64-bdf10b9edcc5" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/72c2ad8e-eeeb-45b4-bb64-bdf10b9edcc5" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=JetBrains+Mono:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap",
      },
      { rel: "stylesheet", href: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ro">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

function HeaderSearch() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const run = () => {
    if (!open) {
      setOpen(true);
      return;
    }
    navigate({ to: "/", search: { q: value.trim() } });
  };

  return (
    <div className="flex items-center gap-1">
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            navigate({ to: "/", search: { q: value.trim() } });
          }
          if (e.key === "Escape") setOpen(false);
        }}
        placeholder="Caută traseu, județ, zonă…"
        aria-label="Caută trasee"
        className={`font-body border-b border-charcoal/40 bg-transparent py-1 text-sm outline-none transition-all placeholder:opacity-40 focus:border-charcoal ${
          open ? "w-36 px-1 sm:w-56" : "w-0 border-transparent p-0"
        }`}
        tabIndex={open ? 0 : -1}
      />
      <button type="button" onClick={run} aria-label="Caută trasee" title="Caută trasee">
        <Icon name="search" />
      </button>
    </div>
  );
}

function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [guideId, setGuideId] = useState(routes[0].id);

  useEffect(() => {
    setGuideId(getLastRouteId());
  }, [pathname]);

  const active = pathname.startsWith("/trasee/")
    ? "ghid"
    : pathname.startsWith("/ajutor")
      ? "ajutor"
      : "trasee";

  const cls = (key: string, divider: boolean) =>
    `flex flex-1 flex-col items-center justify-center gap-1 ${
      divider ? "tab-divider" : "relative"
    } ${active === key ? "tab-active" : ""}`;

  return (
    <nav className="fixed bottom-3 left-6 right-6 z-[110] flex h-16 items-center justify-around overflow-hidden rounded-sm border-2 border-charcoal bg-white shadow-[8px_8px_0_rgba(0,0,0,0.2)]">
      <Link to="/" className={cls("trasee", true)}>
        <Icon name="explore" className="text-xl" />
        <span className="font-label text-[10px] font-bold">TRASEE</span>
      </Link>
      <Link to="/trasee/$id" params={{ id: guideId }} className={cls("ghid", true)}>
        <Icon name="description" className="text-xl" />
        <span className="font-label text-[10px] font-bold">GHIDURI</span>
      </Link>
      <Link to="/ajutor" className={cls("ajutor", false)}>
        <Icon name="help" className="text-xl" />
        <span className="font-label text-[10px] font-bold">AJUTOR</span>
      </Link>
    </nav>
  );
}


function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const [newGuideOpen, setNewGuideOpen] = useState(false);

  useEffect(() => {
    ensureCustomGuidesRegistered();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="pocketbook flex flex-col">
        <header className="border-b border-charcoal/10 px-6 pb-4 pt-6">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <Link to="/" className="font-headline truncate text-2xl font-bold tracking-tight">
                DiTrip
              </Link>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <HeaderSearch />
              <button
                onClick={() => setNewGuideOpen(true)}
                aria-label="Adaugă ghid nou"
                title="Adaugă ghid nou"
                className="font-label flex items-center gap-1 border-2 border-charcoal px-2 py-1 text-[10px] uppercase active:bg-charcoal active:text-parchment"
              >
                <Icon name="add" className="text-[18px]" />
                <span className="hidden sm:inline">Ghid nou</span>
              </button>
            </div>
          </div>
        </header>

        <main className="no-scrollbar flex-1 overflow-y-auto pb-32">
          <Outlet />
        </main>

        <BottomNav />
        <NewGuideDialog open={newGuideOpen} onClose={() => setNewGuideOpen(false)} />
      </div>
    </QueryClientProvider>
  );
}

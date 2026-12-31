import { useEffect, type ReactNode } from "react";
import "./variant-a.css";

interface VariantALayoutProps {
  children: ReactNode;
  benefits: { title: string; description: string }[];
}

// Split-test variant A: same content as the start page, different design.
export default function VariantALayout({ children, benefits }: VariantALayoutProps) {
  // Theme the whole document so dropdowns and toasts (rendered outside this tree) match.
  useEffect(() => {
    const root = document.documentElement;
    const previousClass = root.className;
    const previousScheme = root.style.colorScheme;
    root.className = "theme-a";
    root.style.colorScheme = "light";
    return () => {
      root.className = previousClass;
      root.style.colorScheme = previousScheme;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-2xl mx-auto px-4">
        <header className="flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <span className="va-heading flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground text-lg">K</span>
            <span className="va-heading text-sm leading-tight text-primary">KI-Klick<br />Methode</span>
          </div>
          <span className="text-xs text-muted-foreground">Eignungs-Check</span>
        </header>

        <main>
          <section className="text-center pt-4 pb-6">
            <span className="inline-block rounded-full bg-accent text-accent-foreground px-3 py-1 text-[11px] font-bold uppercase tracking-wide">
              Eignungs-Check
            </span>
            <h1 className="va-heading mt-4 text-2xl sm:text-3xl leading-tight">
              Finde in 30 Sekunden heraus, ob du mit der KI-Klick Methode ein zweites Einkommen aufbauen kannst
            </h1>
            <p className="mt-4 text-muted-foreground">
              Beantworte ein paar kurze Fragen und finde sofort heraus, ob du geeignet bist.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              350+ erfolgreiche Partner · 90% automatisiert · Keine Vorkenntnisse nötig
            </p>
          </section>

          <div id="va-quiz" className="va-card p-4 sm:p-7 shadow-lg">{children}</div>
        </main>
      </div>

      <div className="max-w-3xl mx-auto px-4">
        <section className="pt-10">
          <h2 className="va-heading text-center text-2xl mb-6">Das bekommst du als Partner</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {benefits.map((benefit, index) => (
              <div key={benefit.title} className="va-card p-4">
                <span className="va-heading flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm">
                  {index + 1}
                </span>
                <h3 className="va-heading mt-3">{benefit.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5 rounded-xl bg-accent p-5">
          <h2 className="va-heading text-lg">Das System für normale Angestellte</h2>
          <p className="mt-2 text-sm">
            Baue dir neben deinem Job ein zweites Einkommen auf. Ohne verkaufen zu müssen oder ein eigenes Business von null zu starten.
          </p>
          <ul className="mt-3 list-disc pl-5 text-sm space-y-1">
            <li>Keine Vorerfahrung nötig</li>
            <li>Nur 1-2h Zeitaufwand pro Tag</li>
            <li>Von überall aus möglich</li>
            <li>Neben dem Job machbar</li>
            <li>Ohne dein Gesicht zu zeigen</li>
          </ul>
          <div className="mt-5 flex items-center gap-3">
            <img
              src="/assets/WhatsApp_Image_2025-12-12_at_11.54.15_(1)_1765900281327.jpeg"
              alt="Florian Benedict"
              className="h-16 w-16 rounded-full object-cover"
            />
            <div className="text-sm">
              <p className="font-semibold">Florian Benedict</p>
              <p className="text-muted-foreground">Gründer der KI-Klick Methode</p>
            </div>
          </div>
        </section>

        <section className="py-10 text-center">
          <h2 className="va-heading text-2xl">Bereit für den ersten Schritt?</h2>
          <p className="mt-2 mb-5 text-muted-foreground">Finde jetzt heraus, ob das System zu dir passt.</p>
          <button
            type="button"
            onClick={() => document.getElementById("va-quiz")?.scrollIntoView({ behavior: "smooth" })}
            className="va-heading rounded-lg bg-primary text-primary-foreground px-8 py-3"
          >
            Quiz starten
          </button>
        </section>

        <footer className="border-t py-5 flex flex-wrap justify-between gap-3 text-xs text-muted-foreground">
          <span>© 2026 KI-Klick Methode · Alle Rechte vorbehalten.</span>
          <span className="flex gap-4">
            <a href="/datenschutz" className="underline">Datenschutz</a>
            <a href="/impressum" className="underline">Impressum</a>
          </span>
        </footer>
      </div>
    </div>
  );
}

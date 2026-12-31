import { useEffect, type ReactNode } from "react";
import { Check } from "lucide-react";
import "./variant-b.css";

interface VariantBLayoutProps {
  children: ReactNode;
  benefits: { title: string; description: string }[];
}

// Split-test variant B: same funnel and page structure, skill-focused angle.
export default function VariantBLayout({ children, benefits }: VariantBLayoutProps) {
  // Theme the whole document so dropdowns and toasts (rendered outside this tree) match.
  useEffect(() => {
    const root = document.documentElement;
    const previousClass = root.className;
    const previousScheme = root.style.colorScheme;
    root.className = "theme-b";
    root.style.colorScheme = "light";
    return () => {
      root.className = previousClass;
      root.style.colorScheme = previousScheme;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="vb-dark px-4 pt-10 pb-24">
        <div className="max-w-2xl mx-auto">
          <span className="vb-lime text-xs font-bold uppercase tracking-widest">Neben dem Job</span>
          <h1 className="vb-heading mt-3 text-3xl sm:text-4xl leading-tight">
            Mit KI neben deinem Job ein zweites Standbein aufbauen
          </h1>
          <p className="mt-4 text-base sm:text-lg">
            Als Quereinsteiger, mit 1–2 Stunden am Tag und ohne dein Gesicht zu zeigen
          </p>
          <p className="vb-lime mt-5 font-semibold">
            4 Fragen beantworten und loslegen ↓
          </p>
        </div>
      </section>

      <main className="max-w-2xl mx-auto px-4 -mt-16">
        <div id="vb-quiz" className="vb-card p-4 sm:p-7 shadow-xl">{children}</div>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          350+ erfolgreiche Partner · 90% automatisiert
        </p>
      </main>

      <div className="max-w-2xl mx-auto px-4">
        <section className="pt-12">
          <h2 className="vb-heading text-2xl mb-4">Das ist für dich drin</h2>
          <ul>
            {benefits.map((benefit) => (
              <li key={benefit.title} className="flex gap-3 border-t py-3">
                <span className="vb-dot flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                  <Check className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-semibold">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="vb-dark mt-12 px-4 py-10">
        <div className="max-w-2xl mx-auto">
          <h2 className="vb-heading text-2xl">Gemacht für Menschen mit festem Job</h2>
          <p className="mt-3">
            Du lernst eine Fähigkeit, die du neben deiner Arbeit anwenden kannst. Ohne Programmierkenntnisse und in kleinen Schritten.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              "Keine Vorerfahrung nötig",
              "Nur 1-2h Zeitaufwand pro Tag",
              "Von überall aus möglich",
              "Neben dem Job machbar",
              "Ohne dein Gesicht zu zeigen",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <Check className="vb-lime h-5 w-5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center gap-3">
            <img
              src="/assets/WhatsApp_Image_2025-12-12_at_11.54.15_(1)_1765900281327.jpeg"
              alt="Florian"
              className="h-16 w-16 rounded-full object-cover"
            />
            <div className="text-sm">
              <p className="font-semibold">Florian</p>
              <p className="opacity-75">Gründer</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4">
        <section className="py-10">
          <h2 className="vb-heading text-2xl">Passt das zu dir?</h2>
          <p className="mt-2 mb-5 text-muted-foreground">Finde es mit ein paar Klicks heraus.</p>
          <button
            type="button"
            onClick={() => document.getElementById("vb-quiz")?.scrollIntoView({ behavior: "smooth" })}
            className="vb-heading w-full sm:w-auto rounded-full bg-primary text-primary-foreground px-8 py-3"
          >
            Jetzt prüfen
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

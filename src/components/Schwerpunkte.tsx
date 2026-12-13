// src/components/Schwerpunkte.tsx
// Angebots-Schwerpunkte der Hauptseite (Dezember 2026).
// - Ersetzt auf der Hauptseite den Abschnitt „Mein Ansatz“ (dessen Kernaussagen stecken jetzt hier
//   und in Philosophie/Ablauf), damit die Seite durch das neue Thema nicht länger wird.
// - Erweiterbar: Ein neuer Schwerpunkt ist ein Eintrag in `schwerpunkte`. Mit `sichtbar: false`
//   liegt er vorbereitet im Code, erscheint aber nicht. Das Raster passt sich an 2 oder 3 Karten an.
// - Ernährung ist vorbereitet, aber unsichtbar: Jakob ist noch in der Weiterbildung, deshalb
//   wird das Thema erst nach dem Abschluss beworben (sichtbar: true + Text prüfen).
// - Rechtlich: keine Heil- oder Linderungsversprechen (HWG). Training, keine Therapie.
// - Brand Guide: Du-Form, keine Ausrufezeichen, Lucide Stroke 1.5, Karten Surface Weiß.

import { Check, Dumbbell, Armchair, Apple, type LucideIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

interface Schwerpunkt {
  id: string;
  sichtbar: boolean;
  icon: LucideIcon;
  fuerWen: string;
  titel: string;
  text: string;
  punkte: string[];
  hinweis?: string;
}

const schwerpunkte: Schwerpunkt[] = [
  {
    id: "kraft",
    sichtbar: true,
    icon: Dumbbell,
    fuerWen: "Für Einsteiger und Wiedereinsteiger",
    titel: "Kraft aufbauen",
    text:
      "Aufbauen, nicht aufpumpen. Du lernst die Grundübungen sauber, wirst Schritt für Schritt stärker und baust eine Routine auf, die bleibt.",
    punkte: ["Saubere Technik von Anfang an", "Durchdachte Progression", "Dein Plan in der App"],
  },
  {
    id: "haltung",
    sichtbar: true,
    icon: Armchair,
    fuerWen: "Für alle, die viel sitzen",
    titel: "Haltung & Rücken",
    text:
      "Schreibtisch, Auto, Sofa: Dein Körper passt sich an das an, was du am meisten tust. Wir setzen Kraft für Rücken, Schultern und Gesäß dagegen und mehr Beweglichkeit für Hüfte und Brustwirbelsäule.",
    punkte: ["Haltungs-Check im Assessment", "Kurze Routinen für den Arbeitstag", "Mit Rückenkursleiter-Lizenz"],
    hinweis: "Training, keine Therapie. Akute Beschwerden bitte vorher ärztlich abklären.",
  },
  {
    // Vorbereitet für die Zeit nach der Weiterbildung. Erst sichtbar schalten, wenn der
    // Abschluss da ist, und den Text dann mit Jakob abstimmen.
    id: "ernaehrung",
    sichtbar: false,
    icon: Apple,
    fuerWen: "Für alle, die es im Alltag einfacher wollen",
    titel: "Ernährung",
    text:
      "Essen, das zu deinem Training und deinem Alltag passt. Ohne Verbote, ohne Kalorienzählen als Dauerzustand.",
    punkte: [
      "Ausgangslage gemeinsam anschauen",
      "Kleine Schritte statt Komplettumstellung",
      "Abgestimmt auf dein Training",
    ],
  },
];

const Schwerpunkte = () => {
  const { ref, isVisible } = useScrollAnimation();
  const aktive = schwerpunkte.filter((s) => s.sichtbar);

  return (
    <section id="schwerpunkte" className="section-padding">
      <div
        ref={ref}
        className={`container transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-semibold mb-5">
            Woran wir arbeiten
          </h2>
          <p className="text-lg text-muted-foreground">
            Eine Methode, verschiedene Schwerpunkte. Welcher zu dir passt, klären wir im Erstgespräch.
          </p>
        </div>

        <div
          className={`grid gap-4 md:gap-6 mx-auto ${
            aktive.length >= 3 ? "md:grid-cols-3 max-w-6xl" : "md:grid-cols-2 max-w-4xl"
          }`}
        >
          {aktive.map(({ id, icon: Icon, fuerWen, titel, text, punkte, hinweis }) => (
            <article
              key={id}
              id={`schwerpunkt-${id}`}
              className="flex flex-col p-6 md:p-8 rounded-2xl bg-card border border-border card-hover cursor-default"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "#1B3A5C1A" }}
                  aria-hidden="true"
                >
                  <Icon className="w-5 h-5" style={{ color: "#1B3A5C" }} strokeWidth={1.5} />
                </div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {fuerWen}
                </p>
              </div>
              <h3
                className="text-xl font-semibold mb-3"
                style={{ color: "#0F1A2E", letterSpacing: "-0.018em" }}
              >
                {titel}
              </h3>
              <p
                className="leading-relaxed mb-6"
                style={{ color: "#3A4459", fontSize: "15px", letterSpacing: "-0.005em" }}
              >
                {text}
              </p>
              <ul className="space-y-3">
                {punkte.map((punkt) => (
                  <li key={punkt} className="flex items-start gap-3">
                    <Check
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      style={{ color: "#1B3A5C" }}
                      strokeWidth={1.5}
                    />
                    <span className="text-sm text-muted-foreground">{punkt}</span>
                  </li>
                ))}
              </ul>
              {hinweis && (
                <p className="mt-auto pt-6 text-[12px] text-muted-foreground">{hinweis}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schwerpunkte;

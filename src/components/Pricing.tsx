// src/components/Pricing.tsx
// Brand Guide V1.1: trust-badge entfernt → Nachtblau #1B3A5C
// Check-Icon strokeWidth 1.5 (Fließtext), note-Texte Nachtblau
// NEU-248: Kein-Vertrag-Copy gepatcht, Duo-Block entfernt
// NEU (/start): optionale Props `compact`, `ctaHref`, `ctaTarget`.
// Default-Verhalten (Hauptseite): Button ist ein Link in den Buchungs-Funnel
// (src=website, neuer Tab, Label "Erstgespräch buchen", paket=<slug> zur Lead-Zuordnung).
// Wird ctaHref gesetzt (/start), wird der Button stattdessen ein Link zu dieser
// Adresse. Label, Ziel und Verhalten bleiben; Umbruch erlaubt, ab lg einzeilig.
// Einzelstunde (10.12.2026): eigener Block unter den Paketen, keine vierte
// Paketkarte. Nur auf der Hauptseite (nicht compact), Button führt ins
// Kontaktformular (#kontakt) und schaltet dort die Einzelstunden-Anfrage ein.
// Flexible Angebote (14.12.2026, BPL-Konzept v1.0, Vertrag 1.3.0): Wert vor Preis,
// Monatsbetrag neben dem Gesamtpreis (Gesamtpreis bleibt hervorgehoben, PAngV),
// Beträge wie der Vertragsgenerator im Coach Hub (gleicher Monatsbetrag, erster
// Monat gleicht aus). Nie „Raten“/„Finanzierung“ schreiben (§ 506 BGB n. F.).
// Tür „Nichts Passendes dabei?“ ohne Preis, steht als Abschluss nach der Einzelstunde.
// Jakob-Entscheid 14.12.2026: Monatsbetrag groß, Gesamtpreis klein (bewusst gegen
// § 3 Abs. 3 PAngV, Abmahnrisiko von Jakob übernommen). Gesamtpreis bleibt gut lesbar.

import { Check, ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { BUCHUNG_URL_WEBSITE } from "@/lib/booking";

interface PricingProps {
  compact?: boolean;
  ctaHref?: string;
  ctaTarget?: "_self" | "_blank";
}

const openEinzelstundeAnfrage = () => {
  window.dispatchEvent(new CustomEvent("prefill-contact", { detail: { mode: "einzelstunde" } }));
  document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
};

const openWunschpaketAnfrage = () => {
  window.dispatchEvent(
    new CustomEvent("prefill-contact", {
      detail: { mode: "allgemein", message: "Hallo Jakob, keins der Pakete passt genau zu mir. Das wünsche ich mir: " },
    }),
  );
  document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
};

const WHATSAPP_WUNSCH_URL =
  "https://wa.me/4915567251650?text=" + encodeURIComponent("Hallo Jakob, keins der Pakete passt genau zu mir.");

const FEATURES = [
  "Assessment inkludiert (eigene Einheit)",
  "Trainingsplan in der App mit automatischer Progression",
  "Sessions im JohnReed Augsburg",
];

const Pricing = ({ compact = false, ctaHref, ctaTarget = "_self" }: PricingProps) => {
  const { ref, isVisible } = useScrollAnimation();

  const soloPackages = [
    {
      name: "Starter",
      price: "470",
      description: "5 × 60 Min. · 3 Monate nach Plan",
      // Generator: 1. Monat 158 €, 2. und 3. Monat je 156 € (Summe 470 €)
      monthly: "156",
      popular: false,
    },
    {
      name: "Transformation",
      price: "890",
      description: "10 × 60 Min. · 6 Monate nach Plan",
      // Generator: 1. Monat 150 €, 2. bis 6. Monat je 148 € (Summe 890 €)
      monthly: "148",
      popular: true,
    },
    {
      name: "Intensiv",
      price: "1.700",
      description: "20 × 60 Min. · 12 Monate nach Plan",
      // Generator: 1. Monat 149 €, 2. bis 12. Monat je 141 € (Summe 1.700 €)
      monthly: "141",
      popular: false,
    },
  ];

  return (
    <section id="preise" className="section-padding section-alt">
      <div
        ref={ref}
        className={`container transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* ── Header ── */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-semibold mb-5">
            Pakete & Preise
          </h2>
          <p className="text-lg text-muted-foreground">
            Wann du wie eng begleitet wirst, entscheidest du: wöchentlich zum Start, kurz vor deinem Ziel oder einfach dann, wenn du es brauchst. Dazwischen sagt dir die App, was du trainierst.
          </p>
        </div>

        {/* ── Einzeltraining Pakete ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {soloPackages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative bg-card rounded-2xl p-8 transition-all duration-300 hover:-translate-y-px cursor-default ${
                pkg.popular
                  ? "ring-2 ring-foreground scale-[1.02]"
                  : "border border-border hover:border-foreground/20"
              }`}
              style={{
                boxShadow: "0 1px 3px 0 hsl(216 51% 12% / 0.06)",
              }}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-foreground text-background text-xs font-medium rounded-full">
                  Empfohlen
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-1">{pkg.name}</h3>
                <p className="text-sm text-muted-foreground">{pkg.description}</p>
              </div>

              <div className="mb-6">
                <p>
                  <span className="text-sm text-muted-foreground mr-1">ab</span>
                  <span className="text-4xl font-semibold">{pkg.monthly}€</span>
                  <span className="text-base text-muted-foreground ml-1">im Monat</span>
                </p>
                <p className="text-[13px] text-muted-foreground mt-2">
                  Gesamtpreis {pkg.price}€ · auch einmalig
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      style={{ color: "#1B3A5C" }}
                      strokeWidth={1.5}
                    />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {ctaHref ? (
                <Button
                  asChild
                  variant={pkg.popular ? "default" : "outline"}
                  className="w-full h-auto min-h-10 px-4 whitespace-normal text-center lg:whitespace-nowrap"
                >
                  <a href={ctaHref} target={ctaTarget} rel={ctaTarget === "_blank" ? "noopener noreferrer" : undefined}>
                    Paket {pkg.name} anfragen
                  </a>
                </Button>
              ) : (
                <Button
                  asChild
                  variant={pkg.popular ? "default" : "outline"}
                  className="w-full h-auto min-h-10 px-4 whitespace-normal text-center"
                >
                  <a
                    href={`${BUCHUNG_URL_WEBSITE}&paket=${pkg.name.toLowerCase()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Erstgespräch buchen
                  </a>
                </Button>
              )}
              {!compact && (
                <p className="text-[11px] text-muted-foreground text-center mt-3 text-balance">
                  Kostenloses Erstgespräch. Du entscheidest danach.
                </p>
              )}
            </div>
          ))}
        </div>

        {/* ── Einzelstunde ── */}
        {!compact && (
          <div className="max-w-5xl mx-auto mt-6">
            <div
              id="einzelstunde"
              className="bg-card rounded-2xl p-8 md:p-10 border border-border grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 md:gap-12 items-center"
              style={{ boxShadow: "0 1px 3px 0 hsl(216 51% 12% / 0.06)" }}
            >
              <div>
                <p className="text-sm text-muted-foreground mb-1">Einzelstunde · Technik-Hilfe ohne Paket</p>
                <h3 className="text-2xl font-semibold mb-4">Erst mal eine Stunde</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Du willst wissen, ob deine Kniebeuge sitzt, wie du am Kabelzug richtig ruderst oder wo du im Gym überhaupt anfangen sollst? Dann frag eine Einzelstunde an. Wir arbeiten 60 Minuten an den Übungen, die dir wichtig sind. Ohne Paket, ohne Laufzeit, ohne Verkaufsgespräch.
                </p>
                <p className="text-sm mt-4 font-medium" style={{ color: "#1B3A5C" }}>
                  Wenn du danach mehr willst, rechne ich dir die Stunde innerhalb von 30 Tagen auf ein Paket an.
                </p>
              </div>
              <div className="md:text-right md:min-w-[220px]">
                <span className="text-4xl font-semibold">99€</span>
                <p className="text-sm text-muted-foreground mt-1 mb-6">
                  60 Minuten · im JohnReed Augsburg
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full h-auto min-h-10 px-4 whitespace-normal text-center"
                  onClick={openEinzelstundeAnfrage}
                >
                  Einzelstunde anfragen
                  <ArrowRight className="ml-2 w-4 h-4" strokeWidth={1.5} />
                </Button>
                <p className="text-[11px] text-muted-foreground text-center mt-3 text-balance">
                  Unverbindliche Anfrage. Bezahlung nach der Stunde.
                </p>
              </div>
            </div>
          </div>
        )}
        {/* ── Vierte Tür: individuelles Paket, ohne Preis ── */}
        <div
          className="max-w-5xl mx-auto mt-6 rounded-2xl p-8 bg-foreground text-background grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 md:gap-12 items-center"
        >
          <div>
            <h3 className="text-2xl font-semibold mb-3">Nichts Passendes dabei?</h3>
            <p className="opacity-80 leading-relaxed">
              Schreib mir trotzdem. Gemeinsam finden wir eine Lösung, die zu deinen Zielen passt.
            </p>
          </div>
          {compact ? (
            <Button asChild variant="secondary" className="w-full md:w-auto h-auto min-h-11 px-6 whitespace-normal">
              <a href={ctaHref} target={ctaTarget} rel={ctaTarget === "_blank" ? "noopener noreferrer" : undefined}>
                Kostenloses Erstgespräch buchen
              </a>
            </Button>
          ) : (
            <div className="flex flex-col gap-3 md:min-w-[220px]">
              <Button type="button" variant="secondary" className="w-full h-auto min-h-11 px-6" onClick={openWunschpaketAnfrage}>
                Nachricht schreiben
                <ArrowRight className="ml-2 w-4 h-4" strokeWidth={1.5} />
              </Button>
              <a
                href={WHATSAPP_WUNSCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-11 px-6 rounded-full border border-background/40 text-sm font-medium hover:bg-background/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                WhatsApp
              </a>
              <p className="text-[11px] opacity-70 text-center">
                WhatsApp erhält erst beim Antippen Daten, siehe{" "}
                <a href="/datenschutz#whatsapp" className="underline">Datenschutz</a>.
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default Pricing;

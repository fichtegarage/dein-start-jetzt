// Bedingungen für die Einzelstunde (Fassung 1.0).
// Wortlaut 1:1 aus dem Verträge-Entwurf
// rollen/vertraege/Einzelstunde-Bedingungen_v1.0-Entwurf.md, Abschnitt 2 und 4.
// Textänderungen nur nach Freigabe durch die Rolle Verträge.
import SEOHead from "@/components/SEOHead";

import { BEDINGUNGEN_EINZELSTUNDE_FASSUNG } from "@/lib/einzelstunde";
export { BEDINGUNGEN_EINZELSTUNDE_FASSUNG };

const ziffern: { titel: string; text: string }[] = [
  {
    titel: "1. Anbieter.",
    text: "Jakob Neumann, Jakob Neumann Training, Milchberg 8, 86150 Augsburg, hallo@jakob-neumann.net.",
  },
  {
    titel: "2. Leistung.",
    text: "Eine Trainingsstunde (60 Minuten) im JohnReed Augsburg mit Technik-Arbeit an Übungen deiner Wahl. Nicht enthalten sind Erstgespräch, Assessment, Trainingsplan und App-Zugang. Ein bestimmter Trainingserfolg wird nicht geschuldet.",
  },
  {
    titel: "3. Reservierung und Vertrag.",
    text: "Deine Anfrage über die Website ist unverbindlich. Ich bestätige dir einen freien Termin per E-Mail und halte ihn für dich frei. Der Vertrag über die Einzelstunde kommt vor Ort zu Beginn der Stunde zustande. Da der Vertrag vor Ort geschlossen wird, besteht kein gesetzliches Widerrufsrecht.",
  },
  {
    titel: "4. Preis und Bezahlung.",
    text: "99 € pro Stunde. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet. Du bezahlst direkt nach der Stunde vor Ort, bar, per Echtzeitüberweisung oder PayPal. Die Rechnung bekommst du im Anschluss per E-Mail.",
  },
  {
    titel: "5. Absage.",
    text: "Du kannst jederzeit kostenfrei absagen. Bitte sag mindestens 24 Stunden vorher ab (E-Mail, Telefon oder Nachricht), damit ich den Termin weitergeben kann. Erscheinst du ohne Absage nicht, kann ich künftige Termine nur noch gegen Vorauszahlung reservieren.",
  },
  {
    titel: "6. Terminvergabe.",
    text: "Einzelstunden vergebe ich in meinen freien Zeiten. Bestehende Paketkundinnen und Paketkunden haben bei der Terminvergabe Vorrang.",
  },
  {
    titel: "7. Gesundheit.",
    text: "Vor Beginn der Stunde stelle ich dir einige kurze Ja/Nein-Fragen zu deiner Gesundheit (siehe unten). Trifft eine davon zu, sprechen wir kurz darüber und passen die Übungen an oder verschieben die Stunde, bis eine ärztliche Freigabe vorliegt. Deine Antworten schreibe ich nicht auf. Du trainierst im Rahmen deiner Leistungsfähigkeit, folgst meinen Anweisungen und sagst mir sofort Bescheid, wenn Schmerzen oder Unwohlsein auftreten.",
  },
  {
    titel: "8. Haftung.",
    text: "Für Schäden aus der Verletzung von Leben, Körper oder Gesundheit sowie bei Vorsatz und grober Fahrlässigkeit hafte ich unbeschränkt. Bei einfacher Fahrlässigkeit hafte ich nur bei Verletzung einer wesentlichen Vertragspflicht und begrenzt auf den vorhersehbaren, vertragstypischen Schaden. Verschweigst du gesundheitliche Beschwerden oder trainierst du entgegen meinen Anweisungen oder trotz Schmerzen weiter, wird das als Mitverschulden berücksichtigt. Ich habe eine Berufshaftpflichtversicherung.",
  },
  {
    titel: "9. Anrechnung auf ein Paket.",
    text: "Buchst du innerhalb von 30 Tagen nach deiner Einzelstunde ein Trainingspaket, rechne ich dir 99 € auf den Paketpreis an. Die Anrechnung gilt einmalig für eine Einzelstunde und wird nicht ausgezahlt.",
  },
  {
    titel: "10. Datenschutz.",
    text: "Wie ich mit deinen Daten umgehe, steht in der Datenschutzerklärung dieser Website.",
  },
  {
    titel: "11. Schluss.",
    text: "Es gilt deutsches Recht. Zur Teilnahme an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle bin ich weder verpflichtet noch bereit.",
  },
];

const gesundheitsfragen = [
  "Hast du aktuell Schmerzen oder eine Verletzung?",
  "Hast du Herz-Kreislauf-Beschwerden oder Atemnot bei Belastung?",
  "Hattest du in den letzten 12 Monaten eine Operation?",
  "Bist du schwanger?",
  "Hat dir eine Ärztin oder ein Arzt vom Sport abgeraten?",
];

const EinzelstundeBedingungen = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Bedingungen für die Einzelstunde | Jakob Neumann Training"
        description="Bedingungen für die Einzelstunde bei Jakob Neumann Training in Augsburg: Reservierung, Preis, Absage, Gesundheitsfragen."
        canonical="https://www.jakob-neumann.net/einzelstunde-bedingungen"
        noIndex={true}
      />
      <header className="border-b border-border">
        <div className="container py-6">
          <a href="/" className="text-lg font-semibold tracking-tight">
            Jakob Neumann <span className="text-muted-foreground font-normal">Training</span>
          </a>
        </div>
      </header>

      <main className="container py-16 max-w-2xl">
        <h1 className="text-3xl font-bold mb-10">Bedingungen für die Einzelstunde</h1>

        <section className="space-y-5 text-foreground leading-relaxed">
          {ziffern.map((z) => (
            <p key={z.titel}>
              <strong>{z.titel}</strong> {z.text}
            </p>
          ))}
          <p className="text-sm text-muted-foreground">
            Stand: 10.12.2026, Fassung {BEDINGUNGEN_EINZELSTUNDE_FASSUNG}
          </p>
        </section>

        <section id="gesundheitsfragen" className="mt-12 text-foreground leading-relaxed">
          <h2 className="text-lg font-semibold mb-4">Gesundheitsfragen vor der Einzelstunde</h2>
          <ol className="list-decimal pl-5 space-y-2">
            {gesundheitsfragen.map((frage) => (
              <li key={frage}>{frage}</li>
            ))}
          </ol>
        </section>

        <p className="mt-12">
          <a href="/#kontakt" className="underline underline-offset-4 hover:text-muted-foreground">
            Zurück zur Anfrage
          </a>
        </p>
      </main>

      <footer className="py-12 border-t border-border">
        <div className="container">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Jakob Neumann Training. Alle Rechte vorbehalten.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default EinzelstundeBedingungen;

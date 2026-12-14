import { useState, useEffect } from "react";
import { Send, CheckCircle, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Checkbox } from "@/components/ui/checkbox";
import { BEDINGUNGEN_EINZELSTUNDE_FASSUNG } from "@/lib/einzelstunde";

// Einzelstunde (10.12.2026): gleiches Formular, gleiche Felder, gleiche
// Serverfunktion. Anfrageart und Häkchen-Bestätigung landen nur als Text in der
// Nachricht (keine neuen Datenfelder, keine DSE-Änderung). Häkchen-Wortlaut aus
// Verträge-Entwurf Einzelstunde-Bedingungen v1.0, Abschnitt 3.
type Anfrageart = "allgemein" | "einzelstunde";
const EINZELSTUNDE_KOPF = "Anfrage: Einzelstunde";
const EINZELSTUNDE_FUSS = `Bedingungen für die Einzelstunde (Fassung ${BEDINGUNGEN_EINZELSTUNDE_FASSUNG}) per Häkchen bestätigt.`;
const KONTAKT_URL = "https://buchung.jakob-neumann.net/api/lead-submit?type=contact";
const WHATSAPP_URL = "https://wa.me/4915567251650?text=" + encodeURIComponent("Hallo Jakob, ich habe eine Frage zum Training.");
const MAX_NACHRICHT = 1000 - EINZELSTUNDE_KOPF.length - EINZELSTUNDE_FUSS.length - 4;

const contactSchema = z.object({
  name: z.string().trim().min(2, "Bitte gib deinen Namen ein").max(100, "Name ist zu lang"),
  email: z.string().trim().email("Bitte gib eine gültige E-Mail-Adresse ein").max(255, "E-Mail ist zu lang"),
  message: z.string().trim().min(10, "Bitte schreibe mindestens 10 Zeichen").max(1000, "Nachricht ist zu lang"),
});

const Contact = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const defaultMessage = "Hallo Jakob, ich möchte stärker werden und freue mich, wenn du mich kontaktierst";
  const einzelstundeMessage = "Hallo Jakob, ich möchte eine Einzelstunde reservieren.\nWunschtermine: \nDaran möchte ich arbeiten: ";
  const [anfrageart, setAnfrageart] = useState<Anfrageart>("allgemein");
  const [bedingungenOk, setBedingungenOk] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: defaultMessage,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const handlePrefill = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.mode === "einzelstunde") {
        wechsleAnfrageart("einzelstunde");
        return;
      }
      if (detail?.mode === "allgemein") wechsleAnfrageart("allgemein");
      if (detail?.message) {
        setFormData((prev) => ({ ...prev, message: detail.message }));
      }
    };
    window.addEventListener("prefill-contact", handlePrefill);
    return () => window.removeEventListener("prefill-contact", handlePrefill);
  }, []);

  const wechsleAnfrageart = (art: Anfrageart) => {
    setAnfrageart(art);
    setBedingungenOk(false);
    setErrors({});
    setFormData((prev) => {
      const unveraendert = prev.message === defaultMessage || prev.message === einzelstundeMessage || prev.message.trim() === "";
      if (!unveraendert) return prev;
      return { ...prev, message: art === "einzelstunde" ? einzelstundeMessage : defaultMessage };
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    const istEinzelstunde = anfrageart === "einzelstunde";
    if (istEinzelstunde) {
      const fieldErrors: Record<string, string> = {};
      if (!bedingungenOk) fieldErrors.bedingungen = "Bitte bestätige die Bedingungen für die Einzelstunde";
      if (result.data.message.length > MAX_NACHRICHT) fieldErrors.message = "Nachricht ist zu lang";
      if (Object.keys(fieldErrors).length > 0) {
        setErrors(fieldErrors);
        return;
      }
    }
    const nachricht = istEinzelstunde
      ? `${EINZELSTUNDE_KOPF}\n\n${result.data.message}\n\n${EINZELSTUNDE_FUSS}`
      : result.data.message;

    setIsSubmitting(true);

    try {
      // Seit 13.12.2026 läuft das Formular über den Coach Hub (vorher eigenes Supabase-Projekt,
      // das bei Inaktivität pausierte). Mail-Fehler erscheinen dort im Dashboard.
      const antwort = await fetch(KONTAKT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: result.data.name,
          email: result.data.email,
          message: nachricht,
          website: honeypot,
        }),
      });
      const data = await antwort.json().catch(() => ({}));
      if (!antwort.ok) throw new Error(data?.error || `HTTP ${antwort.status}`);

      setIsSubmitted(true);
      toast({
        title: "Nachricht gesendet.",
        description: "Ich melde mich innerhalb von 24 Stunden bei dir.",
      });

      setTimeout(() => {
        setFormData({ name: "", email: "", message: defaultMessage });
        setAnfrageart("allgemein");
        setBedingungenOk(false);
        setIsSubmitted(false);
      }, 3000);
    } catch (err) {
      console.error("Contact form error:", err);
      toast({
        title: "Fehler beim Senden",
        description: "Bitte versuche es später erneut, ruf mich an (0155 67251650) oder schreib an hallo@jakob-neumann.net.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="kontakt" className="section-padding">
      <div ref={ref} className={`container transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Oder schreib mir einfach
            </h2>
            <p className="text-lg text-muted-foreground">
              Wie es dir am liebsten ist.
            </p>
            {/* Anruf-Knopf (W7): reiner tel:-Link, kein Drittanbieter. Nummer wie im Impressum.
                WhatsApp-Knopf: reiner wa.me-Link ohne eingebettetes Skript; Daten gehen erst beim
                Antippen an WhatsApp (Website-DSE Ziffer 4a, Version 6). */}
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              <a
                href="tel:+4915567251650"
                aria-label="Anrufen: 0155 67251650"
                className="inline-flex items-center gap-2 min-h-11 px-5 rounded-full border border-border text-[15px] font-medium hover:bg-secondary transition-colors"
              >
                <Phone className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Anrufen<span className="hidden md:inline whitespace-nowrap">: 0155 67251650</span></span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-11 px-5 rounded-full border border-border text-[15px] font-medium hover:bg-secondary transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              WhatsApp erhält erst beim Antippen Daten, siehe{" "}
              <a href="/datenschutz#whatsapp" className="underline">Datenschutz</a>.
            </p>
          </div>

          <div className="bg-card rounded-3xl p-8 md:p-10 border border-border">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-14 h-14 rounded-full bg-trust-badge/10 flex items-center justify-center mb-4">
                  <CheckCircle className="w-7 h-7 text-trust-badge" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Nachricht gesendet.</h3>
                <p className="text-muted-foreground">
                  Ich melde mich innerhalb von 24 Stunden.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot gegen Bots: für Menschen unsichtbar und nicht per Tab erreichbar */}
                <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>
                <fieldset>
                  <legend className="block text-sm font-medium mb-2">Worum geht es?</legend>
                  <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-secondary">
                    {([
                      ["allgemein", "Allgemein"],
                      ["einzelstunde", "Einzelstunde"],
                    ] as const).map(([art, label]) => (
                      <button
                        key={art}
                        type="button"
                        aria-pressed={anfrageart === art}
                        onClick={() => wechsleAnfrageart(art)}
                        className={`h-10 rounded-lg text-sm transition-colors ${
                          anfrageart === art ? "bg-card font-medium shadow-sm" : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  {anfrageart === "einzelstunde" && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Deine Anfrage ist unverbindlich. Ich schreibe dir einen freien Termin und halte ihn für dich frei.
                    </p>
                  )}
                </fieldset>

                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Dein Name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`h-12 rounded-xl bg-secondary border-0 ${errors.name ? "ring-2 ring-destructive" : ""}`}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive mt-1.5">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    E-Mail
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="deine@email.de"
                    value={formData.email}
                    onChange={handleChange}
                    className={`h-12 rounded-xl bg-secondary border-0 ${errors.email ? "ring-2 ring-destructive" : ""}`}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive mt-1.5">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Nachricht
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Wie kann ich dir helfen?"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className={`rounded-xl bg-secondary border-0 resize-none ${errors.message ? "ring-2 ring-destructive" : ""}`}
                  />
                  {errors.message && (
                    <p className="text-sm text-destructive mt-1.5">{errors.message}</p>
                  )}
                  {anfrageart === "einzelstunde" && (
                    <p className="text-sm text-muted-foreground mt-1.5">
                      Bitte schreib hier keine Angaben zu deiner Gesundheit. Die besprechen wir vor Ort.
                    </p>
                  )}
                </div>

                {anfrageart === "einzelstunde" && (
                  <div>
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="bedingungen"
                        checked={bedingungenOk}
                        onCheckedChange={(v) => {
                          setBedingungenOk(v === true);
                          if (errors.bedingungen) setErrors((prev) => ({ ...prev, bedingungen: "" }));
                        }}
                        aria-invalid={!!errors.bedingungen}
                        className={`mt-0.5 ${errors.bedingungen ? "ring-2 ring-destructive" : ""}`}
                      />
                      <label htmlFor="bedingungen" className="text-sm leading-relaxed">
                        Ich habe die{" "}
                        <a
                          href="/einzelstunde-bedingungen"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-4"
                        >
                          Bedingungen für die Einzelstunde
                        </a>{" "}
                        gelesen und bin einverstanden. Ich kenne die{" "}
                        <a
                          href="/einzelstunde-bedingungen#gesundheitsfragen"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-4"
                        >
                          Gesundheitsfragen
                        </a>{" "}
                        und sage dir vor der Stunde Bescheid, falls eine davon auf mich zutrifft.
                      </label>
                    </div>
                    {errors.bedingungen && (
                      <p className="text-sm text-destructive mt-1.5">{errors.bedingungen}</p>
                    )}
                  </div>
                )}

                <Button type="submit" className="w-full h-12 rounded-full text-[15px] font-medium" disabled={isSubmitting}>
                  {isSubmitting ? (
                    "Wird gesendet..."
                  ) : (
                    <>
                      {anfrageart === "einzelstunde" ? "Einzelstunde anfragen" : "Nachricht senden"}
                      <Send className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8">
            Jakob Neumann Training • Augsburg & Umgebung
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;

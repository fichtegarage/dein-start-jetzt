import SEOHead from "@/components/SEOHead";
const Impressum = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
  title="Impressum | Jakob Neumann Training"
  description="Impressum von Jakob Neumann Training, Personal Trainer in Augsburg."
  canonical="https://www.jakob-neumann.net/impressum"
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
        <h1 className="text-3xl font-bold mb-10">Impressum</h1>

        <section className="space-y-6 text-foreground leading-relaxed">
          <div>
            <h2 className="text-lg font-semibold mb-2">Angaben gemäß § 5 DDG</h2>
            <p>Jakob Neumann</p>
            <p>Personal Training</p>
          </div>

          <div>
            <p>Milchberg 8</p>
            <p>86150 Augsburg</p>
            <p>Deutschland</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">Kontakt</h2>
            <p>Telefon: 0155 67251650</p>
            <p>E-Mail: hallo@jakob-neumann.net</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
            <p>Jakob Neumann</p>
            <p>Anschrift wie oben</p>
          </div>

          <div id="instagram" className="scroll-mt-6">
            <h2 className="text-lg font-semibold mb-2">Instagram und Datenschutz</h2>
            <p>Dieses Impressum gilt auch für mein Profil bei Instagram.</p>
            <p>Wie ich mit deinen Daten umgehe, auch auf Instagram, steht in der <a href="/datenschutz#instagram" className="underline">Datenschutzerklärung</a>.</p>
          </div>
        </section>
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

export default Impressum;

import { useEffect } from "react";
import { LegalLayout } from "@/components/legal/LegalLayout";

export default function DatenschutzPage() {
    useEffect(() => {
        document.title = "Datenschutzerklärung | Dr. Michelbach & Team";
    }, []);

    return (
        <LegalLayout
            title="Datenschutzerklärung"
            testid="datenschutz-page"
            note="Übernommen aus der bestehenden Datenschutzerklärung von dr-michelbach.de (Stand: November 2026). Die Hinweise zu Hosting, Cookie-Banner und Spamschutz beziehen sich auf die bislang genutzte Plattform und werden an die finale Website angepasst. Vor Veröffentlichung rechtlich prüfen."
        >
            <div>
                <h2>1. Verantwortlicher</h2>
                <p>
                    Praxis Dr. Michelbach &amp; Team
                    <br />
                    Dr. Peter Michelbach
                    <br />
                    Ulmenweg 1 · 72663 Großbettlingen
                    <br />
                    Telefon: <a href="tel:+497022473790">07022 47 379</a>
                    <br />
                    E-Mail: <a href="mailto:praxis@dr-michelbach.de">praxis@dr-michelbach.de</a>
                </p>
            </div>

            <div>
                <h2>2. Hosting</h2>
                <p>
                    Diese Website wird gehostet bei Squarespace Ireland Limited, Le Pole House, Ship Street
                    Great, Dublin 8, Irland. Squarespace verarbeitet die Daten in unserem Auftrag; mit
                    Squarespace besteht ein Vertrag zur Auftragsverarbeitung gemäß Art. 28 DSGVO.
                </p>
                <p className="mt-3">
                    Beim Aufruf der Website werden automatisch Informationen verarbeitet: IP-Adresse, Datum und
                    Uhrzeit der Anfrage, aufgerufene Seite bzw. Datei und zuvor besuchte Seite (Referrer),
                    Zugriffsstatus/HTTP-Statuscode und übertragene Datenmenge, Browsertyp, -version und -sprache
                    sowie das Betriebssystem. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Die Daten werden
                    gelöscht, sobald sie für diesen Zweck nicht mehr erforderlich sind.
                </p>
                <p className="mt-3">
                    Squarespace kann Daten auch an Server in den USA übermitteln. Squarespace ist unter dem
                    EU-US Data Privacy Framework zertifiziert; für die Übermittlung liegt damit ein
                    Angemessenheitsbeschluss der EU-Kommission vor (Art. 45 DSGVO).
                </p>
            </div>

            <div>
                <h2>3. Cookies und Einwilligung</h2>
                <p>
                    Unsere Website verwendet Cookies. Technisch notwendige Cookies setzt Squarespace, um den
                    Betrieb und die Sicherheit der Website zu gewährleisten und Ihre Cookie-Einstellungen zu
                    speichern. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG in Verbindung mit Art. 6 Abs. 1 lit.
                    f DSGVO.
                </p>
                <p className="mt-3">
                    Alle übrigen Cookies und Dienste werden nur mit Ihrer Einwilligung über unser Cookie-Banner
                    gesetzt bzw. geladen. Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft
                    über die Cookie-Einstellungen am unteren Bildschirmrand widerrufen oder ändern.
                </p>
            </div>

            <div>
                <h2>4. Kontaktaufnahme</h2>
                <p>
                    Wenn Sie uns über das Kontaktformular, per E-Mail oder telefonisch kontaktieren,
                    verarbeiten wir Ihre Angaben (Name, E-Mail-Adresse, Telefonnummer und den Inhalt Ihrer
                    Nachricht), um Ihre Anfrage zu bearbeiten und Termine mit Ihnen abzustimmen.
                    Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Ihre Daten werden gelöscht, sobald Ihre
                    Anfrage abschließend bearbeitet ist und keine gesetzlichen Aufbewahrungspflichten
                    entgegenstehen.
                </p>
            </div>

            <div>
                <h2>5. Spamschutz (Google reCAPTCHA)</h2>
                <p>
                    Zum Schutz des Kontaktformulars setzen wir Google reCAPTCHA der Google Ireland Limited ein.
                    Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt darin,
                    unser Kontaktformular vor Spam und missbräuchlicher Nutzung zu schützen.
                </p>
            </div>

            <div>
                <h2>6. Externe Links</h2>
                <p>
                    Unsere Website enthält Links zu Google Maps (Anfahrt). Erst wenn Sie einen solchen Link
                    anklicken, werden Sie auf die Seite des jeweiligen Anbieters weitergeleitet; dort gilt
                    dessen Datenschutzerklärung. Das Hintergrundvideo auf der Startseite wird direkt von dieser
                    Website ausgeliefert – ohne Verbindung zu Drittanbietern.
                </p>
            </div>

            <div>
                <h2>7. Ihre Rechte</h2>
                <p>
                    Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung
                    (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit
                    (Art. 20 DSGVO), Widerruf erteilter Einwilligungen (Art. 7 Abs. 3 DSGVO) sowie Widerspruch
                    (Art. 21 DSGVO). Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde
                    zu beschweren. Wenden Sie sich dazu gern an uns – die Kontaktdaten finden Sie oben.
                </p>
            </div>

            <div>
                <h2>8. Änderungen dieser Datenschutzerklärung</h2>
                <p>
                    Wir passen diese Datenschutzerklärung an, wenn sich unsere Website oder die rechtlichen
                    Vorgaben ändern.
                </p>
            </div>
        </LegalLayout>
    );
}

import { useEffect } from "react";
import { LegalLayout } from "@/components/legal/LegalLayout";

export default function DatenschutzPage() {
    useEffect(() => {
        document.title = "Datenschutzerklärung | Dr. Michelbach & Team";
    }, []);

    return (
        <LegalLayout title="Datenschutzerklärung" testid="datenschutz-page">
            <div>
                <h2>1. Verantwortlicher</h2>
                <p>
                    Zahnarztpraxis Dr. Michelbach &amp; Team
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
                <h2>2. Allgemeines zur Datenverarbeitung</h2>
                <p>
                    Wir nehmen den Schutz Ihrer persönlichen Daten ernst. Diese Website verzichtet bewusst auf
                    Tracking-Werkzeuge, Analyse-Dienste und Marketing-Cookies. Personenbezogene Daten werden nur
                    verarbeitet, soweit das für den Betrieb der Website und die Beantwortung Ihrer Anfragen
                    erforderlich ist.
                </p>
            </div>

            <div>
                <h2>3. Kontaktformular</h2>
                <p>
                    Wenn Sie uns über das Kontaktformular schreiben, verarbeiten wir Ihre Angaben (Name,
                    E-Mail-Adresse, freiwillig Telefonnummer und Ihre Nachricht) ausschließlich zur Beantwortung
                    Ihrer Anfrage. Ihre Nachricht wird als E-Mail an unsere Praxis übermittelt und dafür
                    gespeichert.
                </p>
                <p className="mt-3">
                    Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) sowie unser
                    berechtigtes Interesse an der Beantwortung Ihrer Anfrage (Art. 6 Abs. 1 lit. f DSGVO). Eine
                    Weitergabe an Dritte erfolgt nicht; für den Versand der Benachrichtigung setzen wir einen
                    E-Mail-Dienstleister ein. <em>[Dienstleister wird vor Veröffentlichung benannt]</em>
                </p>
            </div>

            <div>
                <h2>4. Hosting und Server-Logdateien</h2>
                <p>
                    Beim Aufruf dieser Website verarbeitet der Hosting-Anbieter technisch notwendige Daten (etwa
                    IP-Adresse, Datum und Uhrzeit des Zugriffs, abgerufene Seite), um die Website
                    auszuliefern und ihre Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f
                    DSGVO. <em>[Angaben zum Hosting-Anbieter werden vor Veröffentlichung ergänzt]</em>
                </p>
            </div>

            <div>
                <h2>5. Externe Links</h2>
                <p>
                    Unsere Website verlinkt auf Google Maps zur Anfahrt. Beim Anklicken des Links verlassen Sie
                    unsere Website; ab dann gelten die Datenschutzbestimmungen von Google.
                </p>
            </div>

            <div>
                <h2>6. Ihre Rechte</h2>
                <p>
                    Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung
                    Ihrer personenbezogenen Daten sowie das Recht auf Datenübertragbarkeit und Widerspruch.
                    Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.
                    Wenden Sie sich dazu gern an uns – die Kontaktdaten finden Sie oben.
                </p>
            </div>

            <div>
                <h2>7. Speicherdauer</h2>
                <p>
                    Personenbezogene Daten aus dem Kontaktformular werden gelöscht, sobald sie für die
                    Beantwortung Ihrer Anfrage nicht mehr erforderlich sind und keine gesetzlichen
                    Aufbewahrungspflichten entgegenstehen.
                </p>
            </div>
        </LegalLayout>
    );
}

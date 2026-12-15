import { useEffect } from "react";
import { LegalLayout } from "@/components/legal/LegalLayout";

export default function ImpressumPage() {
    useEffect(() => {
        document.title = "Impressum | Dr. Michelbach & Team";
    }, []);

    return (
        <LegalLayout title="Impressum" testid="impressum-page">
            <div>
                <h2>Angaben gemäß § 5 DDG</h2>
                <p>
                    Zahnarztpraxis Dr. Michelbach &amp; Team
                    <br />
                    Ulmenweg 1
                    <br />
                    72663 Großbettlingen
                </p>
            </div>

            <div>
                <h2>Kontakt</h2>
                <p>
                    Telefon: <a href="tel:+497022473790">07022 47 379</a>
                    <br />
                    E-Mail: <a href="mailto:praxis@dr-michelbach.de">praxis@dr-michelbach.de</a>
                </p>
            </div>

            <div>
                <h2>Verantwortlich für den Inhalt</h2>
                <p>
                    Dr. Peter Michelbach
                    <br />
                    Anschrift wie oben
                </p>
            </div>

            <div>
                <h2>Berufsrechtliche Angaben</h2>
                <p>
                    Berufsbezeichnung: Zahnarzt (verliehen in der Bundesrepublik Deutschland)
                </p>
                <p className="mt-3">
                    Zuständige Landeszahnärztekammer:{" "}
                    <em>[folgt – wird vor Veröffentlichung ergänzt]</em>
                    <br />
                    Zuständige Aufsichtsbehörde / Kassenärztliche bzw. Kassenzahnärztliche Vereinigung:{" "}
                    <em>[folgt – wird vor Veröffentlichung ergänzt]</em>
                    <br />
                    Berufsordnung: <em>[Link folgt – wird vor Veröffentlichung ergänzt]</em>
                </p>
            </div>

            <div>
                <h2>Umsatzsteuer-Identifikationsnummer</h2>
                <p>
                    <em>[folgt – wird vor Veröffentlichung ergänzt, sofern vorhanden]</em>
                </p>
            </div>

            <div>
                <h2>Hinweis zur Website</h2>
                <p>
                    Diese Website befindet sich derzeit im Aufbau. Die Praxisübernahme in Großbettlingen ist für
                    Januar 2027 geplant. Inhalte, Darstellungen und Angaben werden vor Veröffentlichung
                    abschließend geprüft.
                </p>
            </div>
        </LegalLayout>
    );
}

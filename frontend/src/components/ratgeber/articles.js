export const ARTICLES = [
    {
        slug: "zahnimplantate-fragen",
        title: "Zahnimplantate: die wichtigsten Fragen vorab",
        teaser:
            "Was ein Implantat ist, wann es infrage kommt und wie die Planung abläuft – die wichtigsten Antworten vor dem ersten Beratungstermin.",
        minutes: 4,
        sections: [
            {
                heading: "Was ist ein Zahnimplantat?",
                body: [
                    "Ein Zahnimplantat ist eine künstliche Zahnwurzel, meist aus gut verträglichem Titan. Sie wird in den Kieferknochen eingesetzt und verwächst dort während der Einheilung mit dem Knochen.",
                    "Das Implantat selbst bleibt unsichtbar. Erst der darauf befestigte Zahnersatz – eine Krone, eine Brücke oder eine Prothese – ersetzt den sichtbaren Zahn.",
                ],
            },
            {
                heading: "Kommt ein Implantat für mich infrage?",
                body: [
                    "Das hängt von Ihrer allgemeinen Gesundheit, Ihrer Mundgesundheit und der Knochensituation ab. Diese Voraussetzungen prüfen wir in einer persönlichen Beratung – ein Implantat ist dabei eine von mehreren Möglichkeiten.",
                    "Hat sich der Kieferknochen nach einem Zahnverlust zurückgebildet, kann je nach Ausgangssituation ein Knochenaufbau sinnvoll sein. Auch das klärt die individuelle Diagnostik.",
                ],
            },
            {
                heading: "Wie läuft die Behandlung ab?",
                body: [
                    "Beispielhaft: Beratung und Planung, gegebenenfalls eine vorbereitende Behandlung, die Implantation, die Einheilung, die Versorgung mit Zahnersatz und die Nachsorge. Den genauen Ablauf passen wir an Ihre Situation an – ohne feste Zeitversprechen.",
                ],
            },
            {
                heading: "Was kostet ein Implantat?",
                body: [
                    "Die Kosten hängen von Umfang und Art Ihrer Versorgung ab. Nach Befund und Planung erhalten Sie einen persönlichen Behandlungs- und Kostenplan, in dem wir jede Position verständlich erläutern – bevor Sie eine Entscheidung treffen.",
                ],
            },
        ],
        links: [
            { label: "Mehr zu Zahnimplantaten", to: "/zahnimplantate" },
            { label: "Mehr über All-on-6", to: "/all-on-6" },
        ],
    },
    {
        slug: "zahnarztangst-tipps",
        title: "Mit Zahnarztangst umgehen: Tipps für Ihren nächsten Besuch",
        teaser:
            "Zahnarztangst ist weit verbreitet – und kein Grund zur Scham. Was hilft, wenn der Gedanke an den Besuch schwerfällt.",
        minutes: 3,
        sections: [
            {
                heading: "Sie sind nicht allein",
                body: [
                    "Sehr viele Menschen gehen nur ungern zum Zahnarzt – manche seit Jahren nicht. Das ist kein persönliches Versagen, sondern eine verbreitete Erfahrung. Bei uns müssen Sie sich dafür nicht erklären.",
                ],
            },
            {
                heading: "Sagen Sie es uns",
                body: [
                    "Der wichtigste Schritt ist der einfachste: Sagen Sie uns schon bei der Terminanfrage, dass Sie sich Sorgen machen. Dann planen wir mehr Zeit ein und beginnen mit einem Gespräch statt mit einer Behandlung.",
                ],
            },
            {
                heading: "Kleine Schritte statt Sprung ins kalte Wasser",
                body: [
                    "Ein Kennenlerntermin ohne Behandlung nimmt vielen die größte Hürde. Sie lernen Praxis und Team kennen, wir besprechen Ihre Erfahrungen – und erst danach entscheiden Sie, wie es weitergeht.",
                    "Vor jeder Behandlung vereinbaren wir ein Abbruchsignal. Sobald Sie es zeigen, halten wir sofort inne: Die Kontrolle liegt bei Ihnen.",
                ],
            },
            {
                heading: "Was Sie selbst tun können",
                body: [
                    "Hilfreich sein können eine Vertrauensperson an Ihrer Seite, ruhige Atmung im Wartezimmer und ein Termin zu einer Tageszeit, zu der Sie sich am stabilsten fühlen. Was Ihnen Sicherheit gibt, planen wir gern mit ein.",
                ],
            },
        ],
        links: [{ label: "Mehr für Angstpatienten", to: "/angstpatienten" }],
    },
    {
        slug: "implantate-pflege",
        title: "Implantate und Zahnersatz richtig pflegen",
        teaser:
            "Damit Krone, Brücke oder Implantat lange ihren Dienst tun: was bei der täglichen Pflege zählt – und warum Nachsorge dazugehört.",
        minutes: 3,
        sections: [
            {
                heading: "Tägliche Pflege wie bei eigenen Zähnen",
                body: [
                    "Zahnersatz und Implantate verlangen dieselbe konsequente Pflege wie natürliche Zähne: gründliches Putzen, zweimal täglich, mit einer weichen Zahnbürste. Auch unter Brücken und an Implantatkronen sammeln sich Beläge.",
                ],
            },
            {
                heading: "Die richtigen Hilfsmittel",
                body: [
                    "Zahnseide, Interdentalbürsten oder eine Zahnseide-Einfädelhilfe helfen, Zahnzwischenräume und Brückenpfeiler sauber zu halten. Welche Hilfsmittel zu Ihrer Versorgung passen, zeigen wir Ihnen gern in der Praxis.",
                ],
            },
            {
                heading: "Nachsorge nicht vergessen",
                body: [
                    "Regelmäßige Kontrollen und die professionelle Zahnreinigung sind fester Bestandteil der Nachsorge. So erkennen wir Veränderungen früh – und Ihre Versorgung bleibt länger in gutem Zustand.",
                ],
            },
        ],
        links: [
            { label: "Mehr zur professionellen Zahnreinigung", to: "/professionelle-zahnreinigung" },
            { label: "Mehr zu hochwertigem Zahnersatz", to: "/hochwertiger-zahnersatz" },
        ],
    },
];

export const getArticle = (slug) => ARTICLES.find((a) => a.slug === slug);

import { demoImage, demoUrl } from "../../lib/demoLinks";
import { SECTION_IDS } from "../site";
import type { Trade } from "./trade";

const backLink = { href: "/", label: "Zurück zu allen Websites für Handwerker" };
const bookingHref = `/#${SECTION_IDS.booking}`;

export const maler: Trade = {
  path: "/website-maler",
  label: "Website für Maler",
  documentTitle: "Website für Maler erstellen lassen",
  description:
    "Website für deinen Malerbetrieb zum Festpreis: Leistungen, Referenzen und Anfrage-Formular, in 14 Tagen online. Texte, Design und Technik aus einer Hand.",
  backLink,
  hero: {
    headingId: "maler-titel",
    eyebrow: "Website für Maler",
    title: "Die Website für deinen Malerbetrieb. Zum Festpreis.",
    text: "Kundschaft sucht Maler in der Nähe und entscheidet nach dem ersten Eindruck. Wir bauen dir eine Website, die deine Arbeit zeigt, bei Google gefunden wird und Anfragen direkt in dein Postfach bringt.",
    features: [
      "Leistungen von Innenanstrich bis Fassade, klar erklärt",
      "Vorher-nachher-Bilder deiner Projekte",
      "Anfrage-Formular, das auch am Handy funktioniert",
      "Texte vom Interview, du schreibst nichts selbst",
    ],
    image: demoImage("raumton"),
    imageLink: { href: demoUrl("raumton"), label: "Beispiel: Raumton Malerwerkstatt", external: true },
    actions: [{ href: bookingHref, label: "Kostenloses Erstgespräch buchen" }],
    note: "Raumton ist ein erfundener Beispielbetrieb, gebaut wie ein echtes Kundenprojekt.",
  },
  needs: {
    eyebrow: "Was deine Website braucht",
    title: "Was bei einer Maler-Website zählt.",
    lead: "Wer einen Maler sucht, will schnell sehen, ob du zum Auftrag passt und was es ungefähr kostet.",
    items: [
      { icon: "layout", title: "Leistungen auf einen Blick", text: "Innen, außen, Lackieren, Tapezieren: jede Leistung kurz erklärt, damit Kundschaft sofort weiß, ob sie bei dir richtig ist." },
      { icon: "search", title: "Gefunden in deiner Region", text: "Titel, Texte und Technik sind auf die Suche nach „Maler“ und deinem Ort ausgerichtet." },
      { icon: "message", title: "Anfrage in zwei Minuten", text: "Ein kurzes Formular statt langer Mails. Die Anfrage landet direkt bei dir." },
    ],
  },
  contact: {
    title: "Du bist Maler und willst eine neue Website?",
    lead: "Ein Gespräch von 30 Minuten reicht, den Rest übernehmen wir.",
    action: { href: bookingHref, label: "Gespräch vereinbaren" },
  },
};

export const elektriker: Trade = {
  path: "/website-elektriker",
  label: "Website für Elektriker",
  documentTitle: "Website für Elektriker erstellen lassen",
  description:
    "Website für deinen Elektrobetrieb zum Festpreis: eine Seite pro Leistung, Notdienst sichtbar, Anfrage mit Foto-Upload. In 14 Tagen online.",
  backLink,
  hero: {
    headingId: "elektriker-titel",
    eyebrow: "Website für Elektriker",
    title: "Die Website für deinen Elektrobetrieb. Zum Festpreis.",
    text: "Bei einem Ausfall oder einem Neubau googelt die Kundschaft zuerst. Wir bauen dir eine Website, die Leistungen und Notdienst klar zeigt und Anfragen mit Fotos direkt zu dir bringt.",
    features: [
      "Eine eigene Seite pro Leistung, gut für die Google-Suche",
      "Notdienst immer sichtbar",
      "Anfrage mit Foto-Upload vom Zählerschrank oder der Anlage",
      "Texte vom Interview, du schreibst nichts selbst",
    ],
    image: demoImage("phase"),
    imageLink: { href: demoUrl("phase"), label: "Beispiel: Phase Elektrotechnik", external: true },
    actions: [{ href: bookingHref, label: "Kostenloses Erstgespräch buchen" }],
    note: "Phase ist ein erfundener Beispielbetrieb, gebaut wie ein echtes Kundenprojekt.",
  },
  needs: {
    eyebrow: "Was deine Website braucht",
    title: "Was bei einer Elektriker-Website zählt.",
    lead: "Elektroarbeit ist vertrauensvoll und oft eilig. Die Seite muss in Sekunden zeigen, was du machst und wie man dich erreicht.",
    items: [
      { icon: "phone", title: "Erreichbar, wenn es brennt", text: "Telefonnummer und Notdienst stehen auf jeder Seite, am Handy mit einem Tipp anrufbar." },
      { icon: "layout", title: "Eine Seite pro Leistung", text: "Elektroinstallation, Photovoltaik, Wallbox oder Smart Home: jede Leistung bekommt Raum und ihren eigenen Platz in Google." },
      { icon: "message", title: "Anfrage mit Fotos", text: "Mit einem Bild vom Zählerschrank kannst du schon vor dem Termin einschätzen, was nötig ist." },
    ],
  },
  contact: {
    title: "Du bist Elektriker und willst eine neue Website?",
    lead: "Ein Gespräch von 30 Minuten reicht, den Rest übernehmen wir.",
    action: { href: bookingHref, label: "Gespräch vereinbaren" },
  },
};

export const dachdecker: Trade = {
  path: "/website-dachdecker",
  label: "Website für Dachdecker",
  documentTitle: "Website für Dachdecker erstellen lassen",
  description:
    "Website für deinen Dachdeckerbetrieb zum Festpreis: Leistungen, Referenzen und Karriereseite für neue Mitarbeitende. In 14 Tagen online.",
  backLink,
  hero: {
    headingId: "dachdecker-titel",
    eyebrow: "Website für Dachdecker",
    title: "Die Website für deinen Dachdeckerbetrieb. Zum Festpreis.",
    text: "Ein Dach ist eine große Entscheidung, und die Kundschaft vergleicht vorher. Wir bauen dir eine Website, die deine Leistungen verständlich erklärt, Vertrauen schafft und auch neue Mitarbeitende anspricht.",
    features: [
      "Eine eigene Seite pro Leistung: Dach, Fassade, Reparatur",
      "Referenzen mit Bildern deiner Dächer",
      "Karriereseite mit Schnellbewerbung",
      "Texte vom Interview, du schreibst nichts selbst",
    ],
    image: demoImage("firstlinie"),
    imageLink: { href: demoUrl("firstlinie"), label: "Beispiel: Firstlinie Dach und Fassade", external: true },
    actions: [{ href: bookingHref, label: "Kostenloses Erstgespräch buchen" }],
    note: "Firstlinie ist ein erfundener Beispielbetrieb, gebaut wie ein echtes Kundenprojekt.",
  },
  needs: {
    eyebrow: "Was deine Website braucht",
    title: "Was bei einer Dachdecker-Website zählt.",
    lead: "Kundschaft will sehen, dass du sauber arbeitest. Bewerbende wollen sehen, dass der Betrieb ein guter Arbeitgeber ist.",
    items: [
      { icon: "layout", title: "Leistungen verständlich erklärt", text: "Neueindeckung, Sanierung, Dachfenster: jede Leistung mit Ablauf und Fotos, damit die Kundschaft versteht, was auf sie zukommt." },
      { icon: "user", title: "Mitarbeitende finden", text: "Eine Karriereseite mit Schnellbewerbung, die auch am Handy gut funktioniert." },
      { icon: "search", title: "Gefunden in deiner Region", text: "Titel und Texte sind auf „Dachdecker“ und deinen Ort ausgerichtet." },
    ],
  },
  contact: {
    title: "Du bist Dachdecker und willst eine neue Website?",
    lead: "Ein Gespräch von 30 Minuten reicht, den Rest übernehmen wir.",
    action: { href: bookingHref, label: "Gespräch vereinbaren" },
  },
};

export const schreiner: Trade = {
  path: "/website-schreiner",
  label: "Website für Schreiner",
  documentTitle: "Website für Schreiner und Tischler erstellen lassen",
  description:
    "Website für deine Schreinerei zum Festpreis: Projekte zum Filtern, Seiten für Leistungen und Orte im Umland, Karriereseite. Online in 14 Tagen.",
  backLink,
  hero: {
    headingId: "schreiner-titel",
    eyebrow: "Website für Schreiner und Tischler",
    title: "Die Website für deine Schreinerei. Zum Festpreis.",
    text: "Deine Möbel und Einbauten sprechen für sich, wenn man sie sieht. Wir bauen dir eine Website, die deine Projekte zeigt und bei Google gefunden wird, wenn jemand einen Schreiner in der Nähe sucht.",
    features: [
      "Projekte mit Fotos, filterbar nach Art der Arbeit",
      "Seiten für Leistungen und für Orte im Umland",
      "Karriereseite für Gesellen und Auszubildende",
      "Texte vom Interview, du schreibst nichts selbst",
    ],
    image: demoImage("ahrens"),
    imageLink: { href: demoUrl("ahrens"), label: "Beispiel: Werkstatt Ahrens", external: true },
    actions: [{ href: bookingHref, label: "Kostenloses Erstgespräch buchen" }],
    note: "Werkstatt Ahrens ist ein erfundener Beispielbetrieb, gebaut wie ein echtes Kundenprojekt.",
  },
  needs: {
    eyebrow: "Was deine Website braucht",
    title: "Was bei einer Schreiner-Website zählt.",
    lead: "Handwerk überzeugt durch Bilder. Die Seite muss dein Können zeigen und zugleich bei der Suche nach Ort und Leistung auftauchen.",
    items: [
      { icon: "layout", title: "Projekte, die überzeugen", text: "Küchen, Treppen, Einbauschränke: Fotos deiner Arbeit, sortiert nach Art, damit Kundschaft ähnliche Projekte findet." },
      { icon: "mapPin", title: "Gefunden im Umland", text: "Eigene Seiten für die Orte, in denen du arbeitest, bringen dich bei der Suche vor Ort nach vorn." },
      { icon: "user", title: "Nachwuchs finden", text: "Eine Karriereseite mit Schnellbewerbung für Gesellen und Auszubildende." },
    ],
  },
  contact: {
    title: "Du bist Schreiner und willst eine neue Website?",
    lead: "Ein Gespräch von 30 Minuten reicht, den Rest übernehmen wir.",
    action: { href: bookingHref, label: "Gespräch vereinbaren" },
  },
};

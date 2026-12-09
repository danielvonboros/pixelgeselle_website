# Pixelgesellen

Landingpage der Pixelgesellen (Inhaber Daniel von Boros, bis die Boros & Sanwald GbR gegründet ist): Websites zum Festpreis für Handwerk und kleine Dienstleister.

<p>Single-Page-Anwendung im Browser, vorgerendert. Kein Backend außer dem PHP-Kontaktformular.</p>

### Beschreibung

Verkaufsseite für Website-Pakete zum Festpreis. Die erste Version richtet sich an Handwerk und Bau in Berlin und Brandenburg. Die Struktur ist für mehrere Branchen-Seiten vorbereitet: eine Seite pro Branche, alle Komponenten und Tokens gemeinsam, nur Inhalt und Akzentfarbe verschieden.

Alle sichtbaren Texte sind deutsch. Code, Datei- und Bezeichnernamen sind englisch, Kommentare und diese README deutsch.

### Konventionen

- Kommentare nur für das „Warum“, das der Code nicht zeigt, auf Deutsch und höchstens ein, zwei Zeilen. Längere Erklärungen stehen in dieser README.
- Eine Code-Datei hat höchstens 300 Zeilen und genau eine Aufgabe. Reine Inhaltsdateien in `src/content` sind davon ausgenommen.
- Eine Section setzt Bausteine zusammen und gestaltet keine rohen Elemente selbst.
- Texte stehen nie in Komponenten, sondern in `src/content`.
- Jeder Gestaltungswert hat genau eine Quelle im Theme (`src/theme`), passend zum Pixelgeselle-Designsystem.
- Wiederverwendbare Bausteine liegen in `src/components`, ein Ordner pro Baustein, z. B. `components/card/Card.tsx`, mit zugehöriger Logik daneben.
- Ein Baustein, den nur eine Section braucht, liegt direkt im Ordner dieser Section, z. B. `sections/problems/DefectList.tsx`. Sobald eine zweite Stelle ihn braucht, zieht er nach `src/components`.
- SVG-Icons liegen in `src/assets/icons` und werden über `vite-plugin-svgr` als React-Komponenten importiert (`icon.svg?react`). Genutzt werden sie über `components/icon/Icon.tsx`.

### Struktur

```
src/
  assets/         Icons als SVG (registriert in icons/index.ts) und Bilder
  components/     wiederverwendbare Bausteine, ein Ordner pro Baustein
  content/        alle deutschen Texte, eine Datei pro Section
    trades/       Branchenseiten: Typ, Texte je Gewerk und Liste
    products/     Produkt-Detailseiten: Typen, Liste der Produkte, Wein&Gut-Texte und -Preise
  hooks/          gemeinsame React-Hooks: im Sichtbereich, aktiver Abschnitt, reduzierte Bewegung, automatischer Wechsel
  lib/            kleine Hilfsfunktionen ohne Oberfläche: Routen, Demo-Links, Euro-Format
  pages/          Home, Products, ProductDetailPage, TradePage, Legal und NotFound, aus Sections zusammengesetzt
  sections/       Abschnitte der Seiten, ein Ordner pro Section, mit ihren eigenen Bausteinen
  theme/          Design-Tokens, Keyframes und das MUI-Theme
scripts/          Vorrendern beim Build, Screenshots der Demos
```

Sections der Startseite in Reihenfolge: Hero, Facts, Problems, Process, Packages, Examples, About (das Team), Faq, Booking. Header und Footer umrahmen jede Seite.

Wiederverwendbare Bausteine in `src/components`:

| Baustein | Aufgabe |
| -------- | ------- |
| `Logo` | Wortmarke mit dem gelben Pixel als i-Punkt |
| `Header` | Kopfzeile mit Navigation, Scroll-Fortschritt als Pixelbalken und markiertem Abschnitt |
| `Footer` | Fußzeile mit Links und Rechtstexten |
| `Section` | Rahmen eines Abschnitts mit optionalem Label (mit Nummer), Titel und Einleitung; Hintergründe `paper`, `card`, `ink`, `brand` |
| `Eyebrow` | Kleines Label in Monospace über einer Überschrift; mit `index` steht die Abschnittsnummer davor, z. B. `02 —— So läuft dein Projekt` |
| `Icon` | Zeigt ein Icon aus `assets/icons` nach Namen |
| `PixelStairs` | Dekorative Pixeltreppe, das Markenmotiv |
| `PixelEdge` | Pixeltreppe zwischen zwei Abschnitten verschiedener Farbe |
| `PixelSite` | Bild im Hero: ein Browserfenster, in dem Pixel die Demo-Seiten bauen, siehe Bewegung |
| `RollingNumber` | Ziffern rollen wie ein Zählwerk; für Preise, Fakten und Tage |
| `Reveal` | Blendet Inhalte beim Reinscrollen ein; mit `mask` steigen sie aus einer unsichtbaren Linie auf, so bei Section-Titeln |
| `Magnetic` | Zieht einen Button leicht zur Maus |
| `VisuallyHidden` | Text nur für Screenreader |
| `SkipLink` | Tastatur-Link, der die Navigation überspringt |
| `Seo` | Setzt Titel und Robots-Meta pro Seite |
| `CardGrid` | Responsives Raster für Karten, 2 bis 4 Spalten |
| `InfoCard` | Icon, Titel und Text |
| `ProjectCard` | Beispiel- oder Referenzprojekt mit Bild oder Platzhalter, kippt zur Maus; mit `pageImage` scrollt `PagePreview` beim Hovern durch die ganze Seite |
| `FaqList` | Aufklappbare Fragen und Antworten |
| `AddOnList` | Zusatzleistungen mit Text und Preis |
| `PricingCard` | Paketkarte mit Preis, optionalem Monatshinweis, Leistungen und Button; auf Produkt-Detailseiten |
| `BackLinkBar` | Gelber Balken mit Rücklink, oben auf den Produktseiten |
| `ProductBand` | Dunkles Band über die volle Breite mit großem Vorschaubild, Text, Leistungen und Buttons |
| `VideoPlayer` | Selbst gehostetes MP4 mit Vorschaubild, lädt erst beim Abspielen |
| `DownloadList` | Dateien zum Herunterladen mit Titel, Angaben und Text |

Bausteine, die nur eine Section nutzt, liegen in deren Ordner:

| Section | Bausteine |
| ------- | --------- |
| `sections/hero` | `AnimatedHeadline`: Zeilen steigen auf, jeder Punkt landet als Pixel, der letzte gelb |
| `sections/facts` | `FactList`: große Zahlen mit kurzem Text, die Ziffern rollen ein |
| `sections/problems` | `OldSiteSketch` mit `OldSitePage`: Handy mit einer erfundenen alten Website und nummerierten Markern; `DefectMarker`: quadratischer Marker wie im Mängelprotokoll; `DefectList`: die Probleme als Mängelliste |
| `sections/process` | `Schedule`: Bauzeitenplan des Ablaufs, auf dem Desktop fixiert und vom Scrollen gesteuert; `StepCard`: nummerierter Schritt mit Dauer |
| `sections/packages` | `SizeRow` mit `sizeColumns`: eine Größe der Preistabelle; `PagePixels`: Seitenzahl als Pixel; `IncludedStrip`: was jede Größe enthält; `LaunchOffer`: gelber Streifen mit Startrabatt und freien Plätzen |
| `sections/about` | `TeamCard`: Teammitglied mit großem Foto, Rolle, Werdegang und eigener E-Mail |
| `sections/booking` | `ContactForm`: Formular mit Rechenaufgabe und Honeypot, sendet an `/api/contact.php`; dazu `FormField`, `SubmitButton`, `ContactSuccess`, `PixelCheck`, `contactFields`, `fetchChallenge` und `validateContact` (mit Test) |

Es gibt keinen Router. `App.tsx` bekommt den Pfad als Prop und `resolvePage` in `src/lib/routes.ts` entscheidet, welche Seite gezeigt wird.

### Vorrendern

`yarn build` rendert jede Route als statisches HTML, damit Inhalt, Styles und Meta-Tags mit der ersten Antwort kommen statt erst nach dem JavaScript:

1. `vite build` baut den Client nach `dist/`.
2. `vite build --ssr src/entry-server.tsx` baut eine Node-Version der App nach `dist-ssr/`.
3. `scripts/prerender.js` rendert jede Route aus `src/lib/routes.ts` (`/`, `/produkte`, `/produkte/weingut`, `/impressum`, `/datenschutz` und die Fehlerseite `/404`) mit `renderToString`, zieht die Emotion-Styles mit `@emotion/server` heraus und schreibt `dist/index.html`, `dist/produkte.html`, `dist/produkte/weingut.html`, `dist/impressum.html`, `dist/datenschutz.html` und `dist/404.html`. Aus den indexierbaren Routen schreibt es `dist/sitemap.xml`, mit dem Datum des deployten Commits als `lastmod`. Danach löscht es `dist-ssr/`.

Eine neue Seite ist ein neuer Eintrag in `src/lib/routes.ts`; mit `indexable` landet sie in der Sitemap.

`src/main.tsx` hydriert das vorgerenderte HTML und rendert in `yarn dev`, wo der Root leer ist, ganz normal. Code, der `window` oder `document` liest, muss deshalb in einem Effect laufen, nicht beim Rendern, und der erste Render darf nicht von Uhrzeit, Zufallswerten oder Media Queries abhängen. `useMediaQuery` läuft deshalb ohne `noSsr`: Es liefert erst den Server-Wert und direkt nach der Hydration den echten.

Der Kopf (`<!--app-head-->` in `index.html`) entsteht aus den Inhalten: Titel, Beschreibung, Canonical, Robots, Open Graph und das JSON-LD in `src/content/seo.ts` lesen die Preise aus `src/content/packages.ts`, damit Meta-Tags und Preistabelle nie auseinanderlaufen.

### Produktseite

`/produkte` zeigt, was die Pixelgesellen außer Websites fürs Handwerk bauen. In der Navigation heißt sie „Weitere Produkte“, in der zweiten Kopfzeile auf dem Handy „Produkte“. Texte und Produktliste stehen in `src/content/products.ts`:

- Ein gelber Balken oben führt zurück zu den Websites fürs Handwerk.
- `FeaturedProduct` zeigt ein fertiges Produkt in einem dunklen Band (`ProductBand`) mit großem Vorschaubild und Text daneben. Das ist heute Wein&Gut, die Vorlage für Weingüter von Alexander Sanwald. Vorschaubild, Textlink darunter und der gelbe Button „Details“ führen zur Detailseite, der weiße Button „Demo starten“ zur Live-Demo.
- Produkte in Arbeit nutzen `ProjectCard` mit `status` statt Link, im selben Raster wie die Beispiele auf der Startseite.

Das Vorschaubild `src/assets/images/products/weingut.jpg` ist ein Screenshot der Demo bei 1440 × 900 ohne Demo-Banner. Bei Änderungen an der Demo neu aufnehmen.

### Branchenseiten

`/website-maler`, `/website-elektriker`, `/website-dachdecker` und `/website-schreiner` sprechen je ein Gewerk an, damit die Seite bei der Suche nach „Website für Maler“ und Ähnlichem gefunden wird. `pages/TradePage.tsx` baut sie aus einem `Trade` (`src/content/trades/trade.ts`) mit `BackLinkBar`, `ProductBand`, `ProductParts`, den Preisen der Startseite (`Packages`) und `ProductContact`. Ein weiteres Gewerk braucht nur ein Objekt in `src/content/trades/trades.ts` und einen Eintrag in `tradeList.ts`; Route, Sitemap und Footer-Link entstehen daraus. Jede Seite braucht einen eigenen Titel und eine eigene Beschreibung, sonst gelten sie für Google als doppelt.

### Produkt-Detailseiten

`/produkte/weingut` ist die Detailseite von Wein&Gut. `pages/ProductDetailPage.tsx` baut jede Detailseite aus einem Inhaltsobjekt vom Typ `ProductDetail` (`src/content/products/productDetail.ts`). Ein zweites Produkt braucht also nur eine neue Inhaltsdatei in `src/content/products/` und einen Eintrag in `src/content/products/productDetails.ts`. Die Seite zeigt von oben nach unten:

1. Einen gelben Balken zurück zu allen Produkten.
2. `ProductBand` mit Vorschaubild und dem Button „Live-Demo ansehen“.
3. `ProductParts`: Website, Shop und Verwaltung als `InfoCard`s.
4. `ProductVideo`: das Erklärvideo mit Vorschaubild.
5. `ProductPricing`: die Pakete Traube, Rebe und Weinberg als `PricingCard`s, danach die optionalen Betreuungspakete als `AddOnList`.
6. `ProductDownloads`: die drei PDFs.
7. `ProductContact`: ein gelbes Band, das zur Terminbuchung auf der Startseite führt.

Die fünf Sections einer Detailseite liegen gemeinsam in `sections/productDetail/`, weil sie nur zusammen vorkommen. Texte stehen in `src/content/products/weingut.ts`, Preise in `src/content/products/weingutPricing.ts`. Die Preise folgen dem PDF „Leistungen und Kosten“; beides immer zusammen ändern.

Die Dateien der Detailseite liegen in `public/` und werden unverändert nach `dist/` kopiert:

| Datei | Quelle |
| ----- | ------ |
| `public/downloads/wein-und-gut-shop-und-website.pdf` | Wein-und-Gut-Endkunden-Entwurf |
| `public/downloads/wein-und-gut-verwaltung-keller.pdf` | Wein-und-Gut-Backend-Entwurf |
| `public/downloads/wein-und-gut-leistungen-und-kosten.pdf` | Wein-und-Gut-Leistungen-und-Kosten |
| `public/videos/wein-und-gut-keller.mp4` | Wein-und-Gut-Erklaervideo-Keller, 1920 × 1080, etwa 2 Minuten, 9,7 MB |
| `public/videos/wein-und-gut-keller.jpg` | Bild bei Sekunde 4, das Vorschaubild des Videos |

Die Dateinamen enthalten keine Version: Eine neue Fassung eines PDFs ersetzt die alte unter demselben Namen, und die Links bleiben gültig. Seitenzahl und Größe in `src/content/products/weingut.ts` anpassen. Das Video liegt absichtlich im Repository: Ein Upload per FTP würde beim nächsten Deployment gelöscht, weil rsync mit `--delete` läuft, und YouTube oder Vimeo würden Inhalte von einem anderen Anbieter laden, was die Datenschutzerklärung ausschließt. Der Player lädt nichts, bis jemand auf Abspielen drückt (`preload="none"`).

### Vor dem Livegang

Die erste Version enthält Platzhalter, die vor dem Livegang ersetzt werden müssen:

- Impressum und Datenschutz in `src/content/legal.ts`: geschrieben für Daniel von Boros als Alleininhaber, bis die GbR gegründet ist, dann den Anbieter auf die GbR umstellen. Die Datenschutzerklärung deckt all-inkl als Hosting und Mail, Server-Logs, E-Mail, das Kontaktformular, den cal.com-Link und die selbst gehosteten Schriften ab. Vor jedem weiteren Dienst erweitern. Es gibt keine Telefonnummer, das Kontaktformular ist neben der E-Mail der zweite schnelle Weg.
- Domain und E-Mail: `pixelgesellen.de` und `kontakt@pixelgesellen.de` stehen in `src/content/site.ts` und `public/robots.txt`; die Sitemap entsteht aus `site.url`. Die persönlichen Adressen `daniel@` und `alex@pixelgesellen.de` stehen in `src/content/about.ts`.
- Terminbuchung: der cal.com-Link in `src/content/site.ts`. Um den Kalender einzubetten statt zu verlinken, das auskommentierte iframe in `src/sections/booking/Booking.tsx` aktivieren.
- Kontaktformular: das Postfach `noreply@pixelgesellen.de` im KAS anlegen und `contact-config.php` auf den Server legen, siehe Kontaktformular. Danach eine Testnachricht von der Live-Seite schicken.
- Preise: Die Größen S, M und L in `src/content/packages.ts` sind Startwerte, die nach dem ersten Projekt kalibriert werden. Der Mehrwertsteuer-Hinweis geht von regulärer Umsatzsteuer aus; bei Kleinunternehmerregelung ändern.
- Startangebot: `referenceSlotsLeft` in `src/content/packages.ts` zählt die freien Plätze des Startrabatts. Mit jedem neuen Kunden verringern und den Streifen entfernen, wenn er bei null ist.
- Hosting in der Betreuung: Webspace weiterzuverkaufen braucht einen Reseller-Vertrag bei all-inkl.
- Fotos: Die Teamkarten zeigen das Foto aus `photo` in `src/content/about.ts`. Mit `photoPosition` lässt sich pro Person einstellen, welcher Teil im Rahmen zu sehen ist. Echte Arbeitsfotos würden die Seite stärker machen als Porträts.
- Beispiele: Die vier Demo-Seiten liegen im Repository `pixelgeselle-demos` und sind unter `https://demos.pixelgesellen.de/<seite>/` verlinkt. Sie müssen vor dieser Seite deployt sein, sonst führen die Links ins Leere. Die Kartenbilder laden von `/catalog/<seite>.jpg` auf der Demo-Subdomain; solange es sie nicht gibt, zeigen die Karten ihre Farbe und die Pixeltreppe. Eine echte Referenz ist als auskommentierter Eintrag in `src/content/examples.ts` vorbereitet; aktivieren, sobald der Kunde zugestimmt hat.

### Kontaktformular

Das Formular steht im Buchungsabschnitt neben dem Kalender-Link. `ContactForm` lädt eine kleine Rechenaufgabe von `public/api/contact.php`, das Vite nach `dist/api/contact.php` kopiert, und schickt die Nachricht dorthin. Das Skript läuft bei all-inkl mit PHP 8.1 oder neuer und sendet mit `mail()`:

- Von `Pixelgesellen <noreply@pixelgesellen.de>` an `kontakt@pixelgesellen.de`. Reply-To ist der Besucher, eine Antwort auf die Mail geht also an ihn.
- Betreff `Kontaktformular: <Betrieb oder Name>`, reiner Text mit Name, Betrieb, E-Mail, Telefon und Nachricht.
- Spamschutz ohne Dritte: eine mit einem Secret signierte Rechenaufgabe, mindestens 3 Sekunden zwischen Laden der Aufgabe und Senden, ein verstecktes Honeypot-Feld, eine Prüfung des Origin-Headers und höchstens 5 Nachrichten pro Stunde und Verbindung. Gespeichert wird nur die gehashte Verbindung für das Limit; Einträge älter als eine Stunde werden beim nächsten Senden gelöscht, wie die Datenschutzerklärung sagt.

Die Eingaben werden im Browser von `validateContact` geprüft und auf dem Server noch einmal. Der Test dazu läuft mit `yarn test`.

Das Skript ist dasselbe wie bei raumideenwerk. Es liest Empfänger, Absender und Secret aus `contact-config.php` eine Ebene über dem Web-Root, damit das Secret nie im Repository liegt und mehrere Domains des Accounts die Datei teilen können. `server/contact-config.example.php` zeigt den Eintrag für diese Seite:

1. Im KAS das Postfach `noreply@pixelgesellen.de` anlegen, damit der Absender existiert und Bounces ankommen. `kontakt@pixelgesellen.de` muss ebenfalls existieren.
2. Ein Secret erzeugen mit `openssl rand -hex 32`.
3. Den Eintrag in `contact-config.php` neben den Domain-Ordnern auf dem Server ergänzen, oder das Beispiel unter diesem Namen hochladen, und das Secret einsetzen.

In `yarn dev` antwortet statt PHP ein kleiner Mock in `vite.config.ts`: Die Aufgabe ist immer `3 + 4`, und nichts wird gesendet. Das Deployment schlägt fehl, wenn `dist/api/contact.php` fehlt.

### Theme

`src/theme/tokens.ts` enthält die Rohwerte des Designsystems: Farben, Schriften, Radien und Layout-Größen. `src/theme/theme.ts` macht daraus mit `createAppTheme(accent)` ein MUI-Theme.

Die Palette trennt zwei Akzente:

- `palette.brand` ist immer Zollstock-Gelb. Es kennzeichnet die Marke selbst: den Pixel im Logo, das Favicon, kleine Hervorhebungen.
- `palette.primary` ist der Branchen-Akzent für Buttons und Betonungen. Standard ist Gelb. Eine Branchen-Seite übergibt einen anderen Akzent aus `accents` (`petrol`, `brick`) an `createAppTheme`, sonst ändert sich nichts.

Gelb ist nur eine Flächenfarbe. Text auf Gelb ist immer `ink`; gelber Text auf `paper` ist nicht lesbar und kommt nie vor.

Komponenten dürfen die neutralen Tokens (`ink`, `paper`, `line`, …) und das Marken-Gelb aus `tokens.ts` direkt nutzen, weil sie sich nie mit dem Akzent ändern. Alles, was dem Branchen-Akzent folgen soll, etwa Buttons und der Fokus-Schein von Formularfeldern, liest `palette.primary` aus dem Theme.

Überschriften nutzen `text-wrap: balance` und Fließtext `text-wrap: pretty` aus dem Theme, damit Zeilen ohne manuelle Umbrüche gleichmäßig brechen.

### Bewegung

Jede Animation hat eine Aufgabe: Sie zeigt, wie aus Pixeln in 14 Tagen eine Website wird, oder sie bestätigt eine Aktion. Dauern, Kurven und Versatz stehen in `motion` in `src/theme/tokens.ts`, die Keyframes in `src/theme/keyframes.ts`.

- **Hero:** `PixelSite` zeichnet ein Raster von 24 × 16 auf ein Canvas. Die Layouts von drei Demo-Seiten sind Rechtecke in `components/pixelSite/layouts.ts`. `pixelEngine.ts` bewegt einen Pixel pro Zelle mit Federphysik: Die erste Seite fällt Zeile für Zeile ein, die nächsten ordnen sich aus den vorhandenen Pixeln um. Ein Tageszähler läuft bis 14, dann zeigt das Fenster „Online“, und `photoLayer.ts` verwandelt die Pixel Zelle für Zelle entlang einer Diagonale in den echten Screenshot der Demo (`demos.pixelgesellen.de/catalog/<slug>.jpg`). Vor der nächsten Seite zerfällt der Screenshot wieder. Die Maus schiebt Pixel beiseite. Die Schleife pausiert, wenn das Canvas nicht sichtbar oder der Tab verborgen ist, und zeichnet nur, solange sich etwas bewegt.
- **Ablauf:** Auf dem Desktop fixiert sich `Schedule`, während man durch 260 % der Fensterhöhe scrollt. Das Scrollen setzt eine CSS-Variable `--t` von 0 bis 15; jede Zelle des Plans berechnet ihre Füllung daraus in CSS, ein Scroll-Frame kostet also keinen React-Render. Auf dem Handy läuft der Plan einmal ab, sobald er sichtbar ist, und alle vier Schritte stehen als Karten darunter.
- **Kennst du das?:** Die alte Website im Handy bekommt ihre nummerierten Marker, sobald der Abschnitt sichtbar ist. Die Liste hebt einen Mangel nach dem anderen hervor, zusammen mit seinem Marker, bis der Besucher auf einen Punkt zeigt.
- **Beispiele:** Jede Karte hat einen ganzseitigen Screenshot in `src/assets/images/examples/`. Mit Maus scrollt er von oben nach unten, solange der Zeiger auf der Karte ist; auf Touchscreens scrollt er von selbst auf und ab. Der Screenshot lädt erst, wenn die Karte in der Nähe des Sichtbereichs ist. Ändert sich eine Demo, `node scripts/capturePages.js raumton phase firstlinie ahrens` ausführen (macOS mit Google Chrome).
- **Section-Titel:** steigen aus einer Linie auf wie die Hero-Überschrift. Die Labels nummerieren die Abschnitte der Startseite in Reihenfolge; die Nummer ist der `index` im jeweiligen Intro-Objekt in `src/content/`. Ändert sich die Reihenfolge, die Nummern dort anpassen.
- **Zahlen:** Preise, Fakten und der Tageszähler nutzen `RollingNumber`. Screenreader bekommen den einfachen Wert.
- **Details:** Section-Köpfe und Kartenraster blenden versetzt ein, der Header zeigt den Scroll-Fortschritt als Pixelbalken und markiert den aktuellen Abschnitt, Karten folgen der Maus, und `PixelEdge` baut eine Treppe in die dunklen und gelben Abschnitte.

Die Bewegung ist ruhig und präzise: eine Kurve für Einblendungen (`motion.ease.out`), `motion.ease.spring` kommt nur mit kaum sichtbarem Überschwingen zur Ruhe, und nichts federt.

`prefers-reduced-motion` wird überall beachtet: Das Canvas zeigt die erste Seite still, der Bauzeitenplan erscheint vollständig, und das Theme schaltet alle Übergänge, Verzögerungen und Schleifen ab.

### Schriften

Bricolage Grotesque für Überschriften, Figtree für Text und IBM Plex Mono für die kleinen Labels und Abschnittsnummern (`fonts.mono`). Alle drei sind über Fontsource selbst gehostet und werden von Vite gebündelt. Nichts wird von Google Fonts geladen: Das Einbinden von Google Fonts überträgt die IP-Adresse der Besucher an Google, was deutsche Gerichte als DSGVO-Verstoß gewertet haben (LG München I, 3 O 17493/20). In `src/main.tsx` werden nur der lateinische Zeichensatz und die genutzten Schnitte importiert.

### Werkzeuge

| Bereich | Werkzeug |
| ------- | -------- |
| Sprache | TypeScript |
| Bibliothek | React 19 |
| Build | Vite 6 |
| Komponenten | MUI v6 |
| Styling | Emotion, über die MUI-Prop `sx` |
| Linting | ESLint 9, typescript-eslint |
| Tests | `node:test`, ohne weitere Abhängigkeit |
| Icons | vite-plugin-svgr |
| Schriften | Bricolage Grotesque, Figtree, IBM Plex Mono, selbst gehostet über Fontsource |
| Paketmanager | yarn |
| Hosting | all-inkl, statisch |

### Abhängigkeiten

<ul>
<li>@emotion/cache</li>
<li>@emotion/react</li>
<li>@emotion/server</li>
<li>@emotion/styled</li>
<li>@fontsource/bricolage-grotesque</li>
<li>@fontsource/figtree</li>
<li>@fontsource/ibm-plex-mono</li>
<li>@mui/material</li>
<li>react</li>
<li>react-dom</li>
</ul>

Entwicklungs-Abhängigkeiten

<ul>
<li>@eslint/js</li>
<li>@types/react</li>
<li>@types/react-dom</li>
<li>@vitejs/plugin-react</li>
<li>eslint</li>
<li>eslint-plugin-react-hooks</li>
<li>eslint-plugin-react-refresh</li>
<li>globals</li>
<li>typescript</li>
<li>typescript-eslint</li>
<li>vite</li>
<li>vite-plugin-svgr</li>
</ul>

### Skripte

```
yarn dev       Dev-Server starten
yarn build     Typen prüfen, bauen und nach dist/ vorrendern
yarn lint      ESLint ausführen
yarn test      Tests ausführen (*.test.js unter src/)
yarn preview   den Produktions-Build lokal ausliefern
```

### Deployment

Jeder Push auf `main` baut die Seite und lädt `dist/` per rsync über SSH zu all-inkl hoch (`.github/workflows/deploy.yml`). Lint und Build müssen durchlaufen, sonst wird nichts hochgeladen. Ein zweiter Push bricht ein noch laufendes Deployment ab, damit sich nie zwei Uploads auf demselben Ziel überschneiden. Der Workflow lässt sich auch von Hand starten, mit einem Probelauf, der nur die Änderungen auflistet.

Nötige Repository-Secrets:

| Secret | Inhalt |
| ------ | ------ |
| `SSH_PRIVATE_KEY` | Privater Schlüssel eines Deploy-Keys, der im all-inkl-Account hinterlegt ist |
| `SSH_KNOWN_HOSTS` | Ausgabe von `ssh-keyscan <host>`, damit der Host-Schlüssel festgelegt ist statt blind vertraut |
| `SSH_USER` | SSH-Benutzer des all-inkl-Accounts |
| `SSH_HOST` | SSH-Host des all-inkl-Accounts |
| `SSH_TARGET` | Zielordner auf dem Server, z. B. `/www/htdocs/<user>/pixelgesellen.de/` |

`public/.htaccess` leitet `http://` und `www.` in einer 301 auf `https://pixelgesellen.de` um, entfernt Schrägstriche am Ende und liefert `/produkte`, `/produkte/weingut`, `/impressum` und `/datenschutz` aus ihren vorgerenderten `.html`-Dateien. Die Seitenregel steht vor der Ordnerregel, weil `/produkte` eine Seite und zugleich der Ordner von `produkte/weingut.html` ist. Aus demselben Grund leitet `/produkte/` auf `/produkte` um, und `DirectorySlash Off` hindert Apache daran, selbst einen Schrägstrich an `/produkte` zu hängen, was sonst in einer endlosen Weiterleitung endet. Jeden anderen unbekannten Pfad beantwortet sie mit Status 404 und `404.html`. Sie setzt HSTS und lässt die gehashten Dateien in `/assets/` ein Jahr im Cache. Die Regeln sind gegen Apache 2.4 getestet; `yarn preview` liest sie nicht und liefert für unbekannte Pfade `index.html`. `/api/contact.php` ist eine Datei und wird von PHP ausgeführt. `contact-config.php` liegt über dem Zielordner und wird von rsync nicht angefasst.

### Changelog

Die Version steht in `package.json`. Major = erste Stelle, Minor = zweite, Fix = dritte.

**0.4.0** (2026-12-03)
- Mehr Sichtbarkeit bei Google: vier Branchenseiten (`/website-maler`, `/website-elektriker`, `/website-dachdecker`, `/website-schreiner`), mit eigenem Titel, eigener Beschreibung und Eintrag in der Sitemap; Links im Footer.
- Titel und Beschreibungen geschärft: Startseite nennt auch Weingüter, `/produkte` hieß nur „Weitere Produkte“, `/produkte/weingut` nennt jetzt Website, Shop und Software.

**0.3.0** (2026-11-18)
- Struktur: Bausteine, die nur eine Section nutzt, liegen jetzt im Ordner dieser Section; `src/components` enthält nur noch wiederverwendbare Bausteine (25 statt 42 Ordner).
- `src/lib/` für Routen, Demo-Links und Euro-Format; Produkt-Inhalte in `src/content/products/`.
- Ungenutzte Bausteine `ModeSwitch` und `priceQuote` entfernt.
- `ContactForm` aufgeteilt (Felder, Prüfung, Rechenaufgabe, Absende-Knopf, Bestätigung); die Prüfregeln haben einen Test (`yarn test`).
- Kommentare auf Deutsch, Konvention angepasst; README auf Deutsch.
- An der Seite selbst ändert sich nichts.

**0.2.0** (2026-11-13)
- Teamfotos: Ausschnitt 5:4, Bildposition pro Person über `photoPosition` in `src/content/about.ts`, damit das Gesicht mittig im Rahmen sitzt.
- Neue Startseite: Hero-Pixel werden zum echten Demo-Screenshot, „Kennst du das?“ als Mängelliste an einer alten Website, große Teamfotos, Faktenzeile mit großen Zahlen, Demo-Karten scrollen durch die ganze Seite, nummerierte Abschnitte in IBM Plex Mono, größere Hero-Überschrift, ruhigere Bewegung.
- Produkte: Vorschaubild und gelber Button „Details“ führen zur Produktseite, „Demo starten“ ist weiß.

**0.1.0**
- Erste Version mit Startseite, Produktseite, Wein&Gut-Detailseite und Rechtstexten.

### User Stories

<ul>
<li>Als Handwerker will ich den Preis sehen, bevor ich mit jemandem spreche, damit ich weiß, ob er in mein Budget passt.</li>
<li>Als Betriebsinhaber am Handy will ich mit zwei Tipps einen Termin buchen, damit ich keine E-Mail schreiben muss.</li>
<li>Als Besucher will ich Beispiele fertiger Websites sehen, damit ich die Qualität beurteilen kann, bevor ich mich festlege.</li>
</ul>

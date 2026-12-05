<p align="center"><img src="public/assets/logo_alpinio_nobg.png" alt="Alpinio Logo" width="160"></p>

# Alpinio v1 – Buchungs- und Zimmerplan-System

Die erste Version von **Alpinio**, einer Hotelverwaltung (PMS) für kleine Hotels und Pensionen.
Entstanden 2024–2025 als Lernprojekt nach meiner Ausbildung zum Software Developer JavaScript
(WIFI Tirol). Ich komme aus der Hotellerie und wollte das Werkzeug bauen, das mir an der Rezeption
gefehlt hat.

Die aktuelle Version von Alpinio entwickle ich inzwischen mit Next.js und PostgreSQL neu.
Dieses Repository zeigt den Stand der ersten Version, mit den Schwächen, die ich heute darin sehe
(siehe unten).

![Zimmerplan mit zwei Testbuchungen](docs/zimmerplan.png)

<table>
  <tr>
    <td><img src="docs/buchung.png" alt="Formular für eine neue Reservierung"></td>
    <td><img src="docs/dashboard.png" alt="Dashboard mit Chart.js-Diagrammen"></td>
  </tr>
  <tr>
    <td align="center">Neue Reservierung</td>
    <td align="center">Dashboard (Gerüst, noch mit Beispieldaten)</td>
  </tr>
</table>

## Funktionen

- **Login und Registrierung** mit gehashten Passwörtern (bcrypt) und JWT im httpOnly-Cookie
- **Zimmerplan:** Zimmer × Tage als Raster, Buchungen als Balken, Zeitraum und Spaltenbreite konfigurierbar
- **Buchungen** anlegen und bearbeiten (Gast, Personen, Anreise, Abreise, Zimmer, Preis)
- **Gästekartei:** Gäste anlegen, suchen (Live-Suche nach Nachnamen) und bearbeiten
- **Dashboard:** Gerüst mit Chart.js, zeigt noch Beispieldaten statt echter Kennzahlen
- Validierung und deutsche Fehlermeldungen direkt im Mongoose-Schema

## Technik

| Bereich    | Umsetzung                                          |
| ---------- | -------------------------------------------------- |
| Server     | Node.js, Express 4, MVC-Aufbau (models/controllers/routes) |
| Datenbank  | MongoDB mit Mongoose (Schemas, Validierung, Hooks)  |
| Ansichten  | EJS mit express-ejs-layouts, Vanilla-JS im Browser  |
| Auth       | bcrypt, jsonwebtoken, cookie-parser                 |

## Lokal starten

Voraussetzungen: Node.js 20.6 oder neuer und eine MongoDB, zum Beispiel per Docker:

```bash
docker run -d --name alpinio-mongo -p 27017:27017 mongo:7
```

Dann:

```bash
npm install
cp .env.example .env   # Werte eintragen, v. a. JWT_SECRET
npm run dev            # http://localhost:3000
```

Unter `/signup` einen Benutzer anlegen, danach einloggen.

## Was ich heute anders machen würde

Beim erneuten Durchsehen 2026 sind mir diese Punkte aufgefallen. Ich lasse sie bewusst stehen,
weil sie zeigen, wo das Projekt herkommt:

- **Fehlende Login-Prüfung auf API-Routen:** Einige POST- und GET-Routen der Gästekartei
  (`/addclient`, `/getclients`, `/updateClient`, `/getclientdata`) haben kein `requireAuth`.
  Wer die URL kennt, könnte Gästedaten lesen oder ändern.
- **Zwischenspeicher im öffentlichen Ordner:** Ausgewählte Gästedaten werden in
  `public/data/data.json` geschrieben und sind damit für jeden abrufbar. Richtig wäre eine
  geschützte Route oder Zustand im Browser.
- **Suche mit ungefiltertem RegExp:** Die Eingabe der Gästesuche geht direkt in einen regulären
  Ausdruck. Sie müsste escaped werden.
- **Datentypen:** Datum und Preis sind als Strings gespeichert, nicht als `Date` und Zahl.
  Überschneidungen von Buchungen prüft die Datenbank nicht.
- **Offene Registrierung:** Jeder kann sich einen Zugang anlegen.
- **Keine Tests.**

Ursprünglich standen außerdem die Datenbank-Zugangsdaten und das JWT-Secret im Code. Für dieses
Repository habe ich sie in Umgebungsvariablen ausgelagert (`.env`, siehe `.env.example`), und
die alten Zugangsdaten sind ungültig.

In der Neuentwicklung von Alpinio sind diese Punkte die Grundlage: geschützte Server-Routen,
relationale Datenbank mit echten Datentypen, Sicherheits-Review und Tests.

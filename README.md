# Calendar Event Icons Card

A calendar card for Home Assistant. Every event gets a moving icon that fits its title: "Dentist" a tooth, "Trip to Rome" the Colosseum, "Restmüll" the grey bin. More than 600 icons are built in, English and German titles are understood.

![Week in columns](docs/week-light.png)

![Week in columns, dark, German](docs/week-dark.png)

*Deutsche Kurzfassung [weiter unten](#deutsch).*

- week in columns or as a list, from 1 to 31 days
- next event with a countdown, progress bar for the event that is running
- tap an event for place and description
- all settings by click, no YAML needed
- light and dark themes, phone and tablet
- one file, nothing is loaded from the internet

## Install

**With the Marketplace (Home Assistant 2026.11 or newer) or HACS (older versions):** Settings → Marketplace, or HACS in the sidebar → menu at the top right → *Custom repositories* → add `https://github.com/smallbits-studio/calendar-event-icons-card` with the type *Dashboard*. Then search for "Calendar Event Icons Card" and download it.

**By hand:** Copy `dist/calendar-event-icons-card.js` to the folder `config/www`. Then add `/local/calendar-event-icons-card.js` as a *JavaScript module* under Settings → Dashboards → menu → Resources.

Reload the browser afterwards. The card needs Home Assistant 2024.11 or newer; it was tested with 2026.12.

## Use

Edit a dashboard, add a card, search for "Calendar Event Icons Card" and choose your calendars. In YAML:

```yaml
type: custom:calendar-event-icons-card
entities:
  - calendar.family
  - calendar.waste
```

| Option | Default | Meaning |
|---|---|---|
| `entities` | required | calendars, see below for own names and colours |
| `title` | month | text at the top |
| `view` | `week` | `week` for columns, `list` for a list without empty days |
| `days` | `7` | number of days, 1 to 31 |
| `start` | `today` | first day: `today`, or `week` for the beginning of the week |
| `show_next` | `true` | next event within 12 hours with a countdown |
| `show_legend` | `true` | names of the calendars |
| `show_navigation` | `true` | arrows for earlier and later days |
| `animated` | `true` | `false` for still icons |
| `rules` | none | own words for icons |

Language, time format and first day of the week come from your Home Assistant profile. Texts are in English and German. Times are shown in the time zone of the browser.

### Own names, colours and words

```yaml
type: custom:calendar-event-icons-card
entities:
  - entity: calendar.family
    name: All of us
    color: "#f06292"
  - calendar.waste
rules:
  dog: [rex, puppy school]
  soccer: ["fc *"]
```

A calendar with its own name or colour can only be edited in YAML. In `rules`, `word` is a whole word, `word*` the beginning, `*word` the end and `*word*` matches anywhere. The names of all icons are on the [preview page](https://smallbits-studio.github.io/calendar-event-icons/demo/), where you can also try out titles.

## Development

```sh
npm test         # tests
npm run build    # writes dist/, needs the project calendar-event-icons in the folder next to this one
```

`demo/index.html` shows the card with made-up events, without Home Assistant. Add `?lang=de` or `?theme=light` to the address.

The icons come from [calendar-event-icons](https://github.com/smallbits-studio/calendar-event-icons). Icons and code were made with the help of AI. MIT license.

## Deutsch

Eine Kalender-Karte für Home Assistant. Jeder Termin bekommt ein bewegtes Icon, das zum Titel passt: „Zahnarzt“ einen Zahn, „Restmüll“ die graue Tonne, „Städtereise Rom“ das Kolosseum. Über 600 Icons sind eingebaut, deutsche und englische Titel werden erkannt.

![Liste](docs/list.png)

**Installieren mit dem Marketplace (ab Home Assistant 2026.11) oder HACS (ältere Versionen):** Einstellungen → Marketplace, oder HACS in der Seitenleiste → Menü oben rechts → *Benutzerdefinierte Repositorys* → `https://github.com/smallbits-studio/calendar-event-icons-card` mit dem Typ *Dashboard* hinzufügen. Danach nach „Calendar Event Icons Card“ suchen, herunterladen und den Browser neu laden.

**Benutzen:** Dashboard bearbeiten, Karte hinzufügen, nach „Calendar Event Icons Card“ suchen und die Kalender auswählen. Ansicht, Anzahl der Tage und alles Weitere lässt sich anklicken. Eigene Namen und Farben für Kalender gehen in YAML, siehe oben.

**Eigene Wörter:** Unter „Eigene Wörter für Icons“ zum Beispiel `dog: [rex, welpenschule]` eintragen. Die Namen aller Icons stehen auf der [Vorschauseite](https://smallbits-studio.github.io/calendar-event-icons/demo/).

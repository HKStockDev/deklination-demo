# German Declension Filter Demo

Interactive filter for German articles and pronouns — select filters in the collapsible sidebar to see matching forms instantly.

Built as a teaching tool demo (Excel slicer workflow → web app).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- **Header** with brand, topic title, and topic switcher
- **Collapsible sidebar** with Excel-style multi-select slicers
- **Add content** form — teachers can add entries in the browser (saved to `localStorage`)
- **Scalable topics** — multiple grammar topics with their own filter dimensions (`src/data/topics.json`)

## Data architecture

Each topic in `src/data/topics.json`:

```json
{
  "id": "artikel-pronomen",
  "title": "Deutsche Artikel & Pronomen filtern",
  "description": "…",
  "dimensions": [
    { "key": "person", "label": "Person" },
    { "key": "type", "label": "Art der Beschreibung" },
    { "key": "case", "label": "Fall" }
  ],
  "entries": [
    {
      "id": "ap-10",
      "result": "einen _en _",
      "values": {
        "person": "3. Person Singular - Maskulin",
        "type": "01 - unbestimmter Artikel",
        "case": "Akkusativ"
      }
    }
  ]
}
```

Add a new grammar topic by appending another object (or use **+ Neues Grammatikthema** in the UI). Filter options are derived from entry values automatically.

# German Declension Filter Demo

Interactive filter for German articles and pronouns — select **Person**, **Art der Beschreibung**, and **Fall** to see matching forms.

Built as a teaching tool demo (Excel slicer workflow → web app).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add more content

Edit `src/data/declensions.json`. Each entry:

```json
{
  "person": "3. Person Singular - Maskulin",
  "type": "01 - unbestimmter Artikel",
  "case": "Akkusativ",
  "result": "einen _en _"
}
```

New description types (e.g. Demonstrativpronomen) work by adding rows with a new `type` value and extending `TYPE_OPTIONS` in `src/lib/filters.ts`.

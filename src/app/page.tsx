import { DeclensionExplorer } from "@/components/DeclensionExplorer";

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <p className="brand">Deklination</p>
        <h1>Deutsche Artikel & Pronomen filtern</h1>
        <p className="lede">
          Person, Art der Beschreibung und Fall wählen — das passende Ergebnis
          erscheint sofort. Erweiterbar um Demonstrativ- oder Relativpronomen.
        </p>
      </header>

      <DeclensionExplorer />
    </main>
  );
}

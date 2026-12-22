export default function App() {
  return (
    <main className="portfolio-shell">
      <iframe
        className="portfolio-frame"
        src={`${import.meta.env.BASE_URL}legacy-portfolio.html`}
        title="Portfolio de Nabila Guennouni"
      />
    </main>
  );
}

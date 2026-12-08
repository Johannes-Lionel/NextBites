export default function LoadingRecipe() {
  return (
    <main className="state-page" aria-live="polite">
      <p className="eyebrow">NEXTBITES</p>
      <h1>Loading recipe…</h1>
      <span className="loading-indicator" aria-hidden="true" />
    </main>
  );
}

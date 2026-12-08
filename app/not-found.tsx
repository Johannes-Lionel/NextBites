import Link from "next/link";

export default function NotFound() {
  return (
    <main className="state-page">
      <p className="eyebrow">NOT ON THE MENU</p>
      <h1>Recipe not found</h1>
      <p>We couldn&apos;t find that recipe. Head back and pick another bite.</p>
      <Link className="button button-dark" href="/">
        Back to home
      </Link>
    </main>
  );
}

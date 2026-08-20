import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Pokémon League</h1>
      <p>Welcome to the Pokémon Champions League!</p>

      <Link href="/league">View League</Link>
    </main>
  );
}
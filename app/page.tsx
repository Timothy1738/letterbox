export default function Home() {
  const tagline = "Finding God in the mess";
  const cows = "The site is for people who need help";
  return (
    <main style={{ padding: "48px", fontFamily: "Georgia, serif" }}>
      <h1>Letterbox</h1>
      <p>{tagline}</p>
      <p>{cows}</p>
    </main>
  );
}
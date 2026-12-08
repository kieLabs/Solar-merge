export default function HomePage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return (
    <main className="game-shell" aria-label="GAMERKie Solar Merge game">
      <iframe
        className="game-frame"
        src={`${basePath}/solar-merge.html`}
        title="Solar Merge — Pluto and the eight planets"
        allow="fullscreen; gamepad"
        loading="eager"
      />
    </main>
  );
}

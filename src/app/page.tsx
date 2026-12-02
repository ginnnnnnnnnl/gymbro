export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-4 px-5 py-8">
      <p className="text-sm text-muted">Phase 0</p>
      <h1 className="font-display text-3xl font-semibold tracking-tight">Gym Bro is set up</h1>
      <section className="rounded-3xl bg-indigo p-6 text-white">   {/* the indigo panel from the design */}
        <p className="font-display text-6xl font-bold text-mint">0%</p>
        <p className="mt-2 text-lilac">Your progress will show here once the app is built.</p>
      </section>
    </main>
  );
}
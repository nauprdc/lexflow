export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
      <div className="text-center max-w-3xl px-6">
        <h1 className="text-6xl font-bold mb-6">
          ⚖️ LexFlow AI
        </h1>

        <p className="text-xl text-gray-300 mb-8">
          L'assistant IA qui automatise les e-mails, les rendez-vous
          et les tâches administratives des cabinets d'avocats.
        </p>

        <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-lg font-semibold">
          Demander une démo
        </button>
      </div>
    </main>
  );
}
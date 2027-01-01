
import Navbar from "../../Components/navbar";
import Footer from "../../Components/footer";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-[#080D1A] text-white">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-20">

        <p className="text-sm font-semibold tracking-widest text-cyan-400">
          CYBERSENTRY AI
        </p>

        <h1 className="mt-4 text-4xl font-bold">
          Security Dashboard
        </h1>

        <p className="mt-4 max-w-2xl text-gray-400">
          Welcome to your security dashboard.
          Explore AI-assisted security insights,
          file analysis and potential digital threats.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold text-cyan-400">
              File Analysis
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              Explore file security information.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold text-cyan-400">
              Threat Monitoring
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              Review potential digital security risks.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold text-cyan-400">
              AI Assistant
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              Explore AI-assisted security insights.
            </p>
          </div>

        </div>

      </section>

      <Footer />
    </main>
  );
}

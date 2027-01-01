
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#080D1A] px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="max-w-3xl">

          <div className="mb-6 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-400">
            AI-POWERED CYBERSECURITY PLATFORM
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Your Digital World.
            <br />
            <span className="text-cyan-400">
              Protected by AI.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            CyberSentry AI helps you identify digital threats,
            analyse suspicious files and strengthen your
            cybersecurity with intelligent AI-assisted insights.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/dashboard"
              className="rounded-lg bg-cyan-400 px-7 py-3 font-semibold text-[#080D1A] hover:bg-cyan-300"
            >
              Explore Dashboard →
            </a>

            <a
              href="/about"
              className="rounded-lg border border-white/20 px-7 py-3 font-semibold text-white hover:bg-white/10"
            >
              Learn More
            </a>
          </div>

        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold text-cyan-400">
              AI Analysis
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Intelligent security insights.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold text-cyan-400">
              Threat Detection
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Identify potential digital risks.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold text-cyan-400">
              File Security
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Analyse suspicious file information.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

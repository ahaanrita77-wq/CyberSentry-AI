
import Navbar from "../../Components/navbar";
import Footer from "../../Components/footer";

export default function About() {
  return (
    <main className="min-h-screen bg-[#080D1A] text-white">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-24">

        <p className="text-sm font-semibold tracking-widest text-cyan-400">
          ABOUT OUR PROJECT
        </p>

        <h1 className="mt-5 text-4xl font-bold sm:text-5xl">
          About CyberSentry AI
        </h1>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-400">
          CyberSentry AI is an AI-assisted cybersecurity
          platform designed to help users understand
          digital security risks, analyse file information
          and explore intelligent security insights.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-3">

          <div className="rounded-xl border border-white/10 bg-white/5 p-7">
            <h2 className="text-xl font-semibold text-cyan-400">
              Our Mission
            </h2>
            <p className="mt-3 text-gray-400">
              Make cybersecurity information easier to
              understand and access.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-7">
            <h2 className="text-xl font-semibold text-cyan-400">
              Our Vision
            </h2>
            <p className="mt-3 text-gray-400">
              Build a smarter and safer digital environment.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-7">
            <h2 className="text-xl font-semibold text-cyan-400">
              Our Technology
            </h2>
            <p className="mt-3 text-gray-400">
              Explore modern web technologies and
              AI-assisted security concepts.
            </p>
          </div>

        </div>

      </section>

      <Footer />
    </main>
  );
}

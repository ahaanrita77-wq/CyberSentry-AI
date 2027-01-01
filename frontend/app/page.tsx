
import Navbar from "../Components/navbar";
import Hero from "../Components/hero";
import Card from "../Components/card";
import Footer from "../Components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080D1A]">

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Security Features */}
      <section className="bg-[#080D1A] px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold tracking-widest text-cyan-400">
              OUR CAPABILITIES
            </p>

            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Smarter Security Starts Here
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-400">
              Explore intelligent security tools designed to help
              you understand and manage digital threats.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            <Card
              icon="🛡️"
              title="Threat Detection"
              description="Identify potential cybersecurity risks and understand suspicious digital activity."
            />

            <Card
              icon="🤖"
              title="AI Security Assistant"
              description="Get AI-assisted explanations and insights about cybersecurity concerns."
            />

            <Card
              icon="🔍"
              title="File Analysis"
              description="Review file information and explore potential security indicators."
            />

          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

    </main>
  );
}

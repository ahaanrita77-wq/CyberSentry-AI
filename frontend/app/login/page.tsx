
import Navbar from "../../Components/navbar";
import Footer from "../../Components/footer";

export default function Login() {
  return (
    <main className="min-h-screen bg-[#080D1A] text-white">
      <Navbar />

      <section className="flex min-h-[650px] items-center justify-center px-6 py-16">

        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#101827] p-8">

          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold">
              Welcome Back
            </h1>

            <p className="mt-3 text-gray-400">
              Sign in to CyberSentry AI
            </p>
          </div>

          <form className="space-y-6">

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-lg border border-white/10 bg-[#080D1A] px-4 py-3 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-lg border border-white/10 bg-[#080D1A] px-4 py-3 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <button
              type="button"
              className="w-full rounded-lg bg-cyan-400 py-3 font-semibold text-[#080D1A] hover:bg-cyan-300"
            >
              Sign In
            </button>

          </form>

          <p className="mt-6 text-center text-sm text-gray-400">
            New to CyberSentry AI?{" "}
            <span className="text-cyan-400">
              Create an account
            </span>
          </p>

        </div>
      </section>

      <Footer />
    </main>
  );
}

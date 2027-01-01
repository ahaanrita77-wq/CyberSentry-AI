
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080D1A] px-6 py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">

        <div>
          <h2 className="text-xl font-bold">
            CyberSentry<span className="text-cyan-400">AI</span>
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Intelligent security for a safer digital world.
          </p>
        </div>

        <div className="flex gap-6 text-sm text-gray-400">
          <a href="/about" className="hover:text-cyan-400">
            About
          </a>

          <a href="/dashboard" className="hover:text-cyan-400">
            Dashboard
          </a>

          <a href="/login" className="hover:text-cyan-400">
            Login
          </a>
        </div>

        <p className="text-xs text-gray-500">
          © 2026 CyberSentry AI. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

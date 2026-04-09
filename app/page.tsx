export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32 flex-1">
        <h1 className="text-5xl font-bold tracking-tight max-w-2xl leading-tight">
          The Fastest Way to{" "}
          <span className="text-indigo-400">Ship Ideas</span>
        </h1>
        <p className="mt-6 text-lg text-gray-400 max-w-xl">
          LaunchPad gives teams the tools to go from idea to production in hours,
          not weeks. Stop planning. Start shipping.
        </p>
        <button className="mt-10 px-8 py-3 bg-indigo-500 hover:bg-indigo-400 text-white font-semibold rounded-lg transition-colors">
          Get Started Free
        </button>
      </section>

      {/* Features */}
      <section className="px-6 py-20 bg-gray-900">
        <h2 className="text-center text-3xl font-bold mb-12">
          Everything you need to launch
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-gray-800 rounded-xl p-8">
            <div className="text-3xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2">Instant Deploys</h3>
            <p className="text-gray-400">
              Push your code and go live in seconds. Zero config, zero downtime,
              zero excuses.
            </p>
          </div>
          <div className="bg-gray-800 rounded-xl p-8">
            <div className="text-3xl mb-4">🔧</div>
            <h3 className="text-xl font-semibold mb-2">Built-in Tooling</h3>
            <p className="text-gray-400">
              CI/CD, previews, rollbacks, and analytics come out of the box so
              your team can focus on building.
            </p>
          </div>
          <div className="bg-gray-800 rounded-xl p-8">
            <div className="text-3xl mb-4">🤝</div>
            <h3 className="text-xl font-semibold mb-2">Team Collaboration</h3>
            <p className="text-gray-400">
              Invite your team, share environments, and ship together without
              stepping on each other's toes.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
        <p className="font-semibold text-white mb-1">LaunchPad</p>
        <p>© {new Date().getFullYear()} LaunchPad, Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}

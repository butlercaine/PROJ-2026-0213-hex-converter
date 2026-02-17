export function About() {
  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center">
            About <span className="text-blue-500">HexConverter</span>
          </h1>
          <p className="mt-4 text-lg text-zinc-400 text-center max-w-2xl mx-auto">
            A simple, fast, and secure tool for converting text to hexadecimal format.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-12 border-t border-zinc-800">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-zinc-400 leading-relaxed">
              We believe that tools for developers should be simple, fast, and respect user privacy. 
              HexConverter was built with these principles in mind — no tracking, no servers storing your data, 
              and no unnecessary features. Just a clean, reliable way to convert text to hexadecimal.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 border-t border-zinc-800">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">What We Offer</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Instant Conversion</h3>
              <p className="text-zinc-400 text-sm">
                Type or paste your text and get hex output immediately. No waiting, no loading screens.
              </p>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Privacy First</h3>
              <p className="text-zinc-400 text-sm">
                All conversion happens in your browser. Your text never leaves your device.
              </p>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Copy to Clipboard</h3>
              <p className="text-zinc-400 text-sm">
                One-click copy functionality makes it easy to use the hex output in your code.
              </p>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Open Source</h3>
              <p className="text-zinc-400 text-sm">
                Our code is transparent and available. Build upon it or contribute improvements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section className="py-12 border-t border-zinc-800">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-zinc-400">
            Have questions or suggestions? We'd love to hear from you.
          </p>
          <p className="text-zinc-500 text-sm mt-4">
            © 2026 HexConverter. Built for developers, by developers.
          </p>
        </div>
      </section>
    </div>
  );
}

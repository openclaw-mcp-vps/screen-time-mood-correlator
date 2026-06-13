export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-16 flex flex-col gap-20">

      {/* Hero */}
      <section className="flex flex-col gap-6 text-center">
        <span className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold">
          Health Tracking
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
          Track how screen time<br />affects your mood
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto">
          Log your daily screen usage and mood check-ins. Discover patterns, spot problem habits, and find your optimal balance — all in one place.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-2">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $8/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn more
          </a>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
          {[
            ["📱", "Screen Time Sync", "Pulls usage data automatically"],
            ["😊", "Mood Check-ins", "Quick daily mood logging"],
            ["📊", "Correlation Charts", "Visual patterns & insights"]
          ].map(([icon, title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4 flex flex-col gap-1">
              <span className="text-2xl">{icon}</span>
              <span className="text-sm font-semibold text-white">{title}</span>
              <span className="text-xs text-[#8b949e]">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="flex flex-col gap-6 items-center">
        <h2 className="text-2xl font-bold text-white">Simple Pricing</h2>
        <div className="w-full max-w-sm bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 flex flex-col gap-5">
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-white">$8</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm">Everything you need to understand your digital habits.</p>
          <ul className="flex flex-col gap-3 text-sm">
            {[
              "Unlimited mood check-ins",
              "Screen time correlation charts",
              "Weekly insight reports",
              "Pattern alerts & recommendations",
              "Export your data anytime"
            ].map(item => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="mt-2 bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg text-center transition-colors"
          >
            Get Started
          </a>
          <p className="text-xs text-[#8b949e] text-center">Cancel anytime. No hidden fees.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          {[
            [
              "How does screen time data get collected?",
              "You manually log your daily screen time or paste data from your device's built-in screen time report. We're working on direct integrations with iOS Screen Time and Android Digital Wellbeing."
            ],
            [
              "How often should I do a mood check-in?",
              "Once a day is enough — ideally at the same time each evening. Consistency matters more than frequency for accurate correlations."
            ],
            [
              "Can I cancel my subscription anytime?",
              "Yes. Cancel with one click from your account settings. You keep access until the end of your billing period, and your data is always exportable."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 flex flex-col gap-2">
              <span className="font-semibold text-white text-sm">{q}</span>
              <span className="text-[#8b949e] text-sm">{a}</span>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pt-4 border-t border-[#30363d]">
        © {new Date().getFullYear()} Screen Time Mood Correlator. All rights reserved.
      </footer>
    </main>
  );
}

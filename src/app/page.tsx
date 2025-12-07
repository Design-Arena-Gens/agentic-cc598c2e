const highlights = [
  {
    title: "Say It Beautifully",
    description:
      "Craft delightful greetings for any moment with gradients, motion, and shareable links.",
  },
  {
    title: "Instant Mood Boost",
    description:
      "Switch between uplifting themes that adapt to the time of day to brighten someone’s inbox.",
  },
  {
    title: "Zero Friction",
    description:
      "Generate and share a message with one tap—no signups, no friction, just pure hello energy.",
  },
];

const steps = [
  {
    label: "1. Pick a vibe",
    description:
      "Choose from curated palettes and fonts tuned to different moods.",
  },
  {
    label: "2. Add your note",
    description: "Draft the perfect hello with AI-assisted prompts.",
  },
  {
    label: "3. Send the cheer",
    description: "Share instantly via link, QR, or scheduled email delivery.",
  },
];

const testimonials = [
  {
    quote:
      "HelloHub made team standups actually fun. Everyone starts the day smiling.",
    name: "Jules Meyer",
    role: "Head of Remote @ Asyncly",
  },
  {
    quote:
      "We embedded HelloHub in our support flow and CSAT jumped 18 points overnight.",
    name: "Nikhil Shah",
    role: "COO @ BrightDesk",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 text-zinc-100">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl font-semibold text-white">
            H
          </span>
          <div>
            <p className="text-lg font-semibold tracking-tight">HelloHub</p>
            <p className="text-sm text-zinc-400">Sending joy in seconds</p>
          </div>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-medium sm:flex">
          <a className="transition-colors hover:text-white" href="#features">
            Features
          </a>
          <a className="transition-colors hover:text-white" href="#how-it-works">
            How it works
          </a>
          <a className="transition-colors hover:text-white" href="#stories">
            Stories
          </a>
          <a className="transition-colors hover:text-white" href="#cta">
            Launch app
          </a>
        </nav>
        <a
          href="#cta"
          className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-zinc-900 shadow-lg shadow-white/20 transition hover:bg-zinc-200"
        >
          Start for free
        </a>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 px-8 py-16 shadow-2xl shadow-black/40">
          <div className="absolute -left-16 top-20 h-48 w-48 rounded-full bg-fuchsia-500/40 blur-3xl" />
          <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-blue-500/40 blur-3xl" />
          <div className="relative flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-wide text-white/70">
                Say hi like you mean it
              </span>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
                A better hello for every moment
              </h1>
              <p className="text-lg text-zinc-200">
                HelloHub helps you deliver heartfelt greetings that feel custom,
                vibrant, and alive. Compose, brand, and share in under ten
                seconds.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#cta"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 shadow-lg shadow-white/20 transition hover:bg-zinc-200"
                >
                  Create your first hello
                </a>
                <a
                  href="#stories"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white hover:text-white"
                >
                  See it in action
                </a>
              </div>
            </div>
            <div className="relative mt-8 w-full max-w-sm self-center rounded-2xl border border-white/20 bg-white/10 p-6 text-left shadow-xl shadow-black/30 md:mt-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white/80">
                  Hello of the day
                </p>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs text-white/70">
                  Sunrise theme
                </span>
              </div>
              <div className="mt-6 rounded-2xl bg-gradient-to-br from-amber-400 via-rose-400 to-indigo-500 p-6 text-zinc-950 shadow-inner">
                <p className="text-xs uppercase tracking-wide text-zinc-950/60">
                  Preview
                </p>
                <p className="mt-4 text-2xl font-semibold leading-tight">
                  “Hello from the bright side! Wishing you momentum, mischief,
                  and a cup of something wonderful.”
                </p>
                <p className="mt-6 text-sm text-zinc-900/80">Delivered to You</p>
              </div>
              <p className="mt-6 text-sm leading-6 text-white/70">
                Schedule it, personalize it, and track reactions in a single
                dashboard. Every hello becomes a moment.
              </p>
            </div>
          </div>
        </section>

        <section
          id="features"
          className="grid gap-8 rounded-3xl border border-white/10 bg-zinc-950/40 p-10 sm:grid-cols-3"
        >
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/5 bg-white/5 p-6 shadow-xl shadow-black/20 transition hover:border-white/20 hover:bg-white/10"
            >
              <h3 className="text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-6 text-zinc-300">
                {item.description}
              </p>
            </div>
          ))}
        </section>

        <section
          id="how-it-works"
          className="grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-10 md:grid-cols-3"
        >
          {steps.map((step) => (
            <div
              key={step.label}
              className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-white/5 p-6 shadow-lg shadow-black/10"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-white/60">
                {step.label}
              </span>
              <p className="text-lg font-semibold text-white">
                {step.description}
              </p>
            </div>
          ))}
        </section>

        <section
          id="stories"
          className="grid gap-6 rounded-3xl border border-white/10 bg-zinc-950/40 p-10 md:grid-cols-2"
        >
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.name}
              className="flex h-full flex-col justify-between rounded-2xl border border-white/5 bg-white/5 p-8 shadow-lg shadow-black/20"
            >
              <p className="text-lg font-medium text-white">
                “{testimonial.quote}”
              </p>
              <footer className="mt-6 text-sm text-white/60">
                <p>{testimonial.name}</p>
                <p>{testimonial.role}</p>
              </footer>
            </blockquote>
          ))}
        </section>

        <section
          id="cta"
          className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500 via-purple-500 to-indigo-500 p-10 text-zinc-900 shadow-2xl shadow-black/30"
        >
          <div className="grid gap-8 md:grid-cols-[1.2fr,1fr]">
            <div>
              <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
                Ready to send a better hello?
              </h2>
              <p className="mt-4 text-base text-zinc-900/80">
                Join thousands who greet their teammates, customers, and
                friends with something memorable.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-3 rounded-2xl bg-white/70 p-4 text-sm">
                <label className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="rounded-xl border border-zinc-200 px-4 py-3 text-sm text-zinc-900 outline-none focus:border-zinc-900"
                />
              </div>
              <button className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800">
                Get early access
              </button>
              <p className="text-xs text-zinc-800/80">
                We’ll send a single hello, then keep quiet until you answer.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-zinc-950/60 py-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} HelloHub. Crafted with care.</p>
          <div className="flex items-center gap-6">
            <a className="hover:text-white" href="#">
              Privacy
            </a>
            <a className="hover:text-white" href="#">
              Terms
            </a>
            <a className="hover:text-white" href="#">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

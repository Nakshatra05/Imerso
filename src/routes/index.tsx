import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Heart, MessageCircle, Bookmark } from "lucide-react";
import { LANGUAGES, TESTIMONIALS } from "@/lib/mock";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Imerso — Turn scrolling into fluency" },
      { name: "description", content: "Learn languages naturally through short-form videos personalized by AI." },
      { property: "og:title", content: "Imerso — Turn scrolling into fluency" },
      { property: "og:description", content: "Learn languages naturally through short-form videos personalized by AI." },
    ],
  }),
  component: Landing,
});

const chips = ["Hola 🇪🇸", "こんにちは 🇯🇵", "Bonjour 🇫🇷", "안녕 🇰🇷", "Ciao 🇮🇹", "Hallo 🇩🇪", "Olá 🇧🇷", "你好 🇨🇳"];

function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-primary/30 blur-3xl animate-blob" />
        <div className="absolute -right-24 top-40 h-[24rem] w-[24rem] rounded-full bg-coral/30 blur-3xl animate-blob" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-electric/25 blur-3xl animate-blob" style={{ animationDelay: "4s" }} />
      </div>

      {/* Nav */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <Link to="/" className="flex items-center">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-foreground/70 md:flex">
          <a href="#how" className="hover:text-foreground">How it works</a>
          <a href="#languages" className="hover:text-foreground">Languages</a>
          <a href="#love" className="hover:text-foreground">Loved by</a>
        </nav>
        <Link to="/onboarding" className="hidden rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background shadow-pop hover:opacity-90 sm:inline-block">
          Start free
        </Link>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pt-16">
        <div>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium backdrop-blur">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-lime text-[10px]">★</span>
            New — AI-curated immersion feed
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-5 font-display text-[clamp(2.6rem,7vw,5.2rem)] font-bold leading-[0.95] tracking-tight text-balance"
          >
            Turn scrolling into <span className="gradient-text">fluency.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-5 max-w-xl text-lg text-foreground/70"
          >
            Imerso replaces your doom-scroll with an endless feed of authentic videos in the language you're learning — and an AI tutor that whispers the words you don't know yet.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/onboarding"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-float transition hover:scale-[1.02]"
            >
              Start learning
              <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/feed"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-5 py-3.5 text-sm font-semibold backdrop-blur hover:border-foreground/30"
            >
              <Play size={14} /> Watch the demo
            </Link>
          </motion.div>

          {/* Floating chips */}
          <div className="relative mt-10 h-20">
            {chips.map((c, i) => (
              <motion.span
                key={c}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.04 }}
                className="absolute rounded-full border border-border bg-card/80 px-3.5 py-2 text-sm font-medium backdrop-blur animate-float"
                style={{
                  left: `${(i * 12) % 90}%`,
                  top: `${(i % 3) * 18}px`,
                  animationDelay: `${i * 0.3}s`,
                  boxShadow: "0 8px 24px -12px rgba(109,94,249,0.35)",
                }}
              >
                {c}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Phone mockup */}
        <PhoneMockup />
      </section>

      {/* Marquee */}
      <section className="border-y border-border bg-card/40 py-5">
        <div className="overflow-hidden">
          <div className="flex w-max gap-10 whitespace-nowrap animate-marquee">
            {[...LANGUAGES, ...LANGUAGES].map((l, i) => (
              <div key={i} className="flex items-center gap-2 text-base font-display font-semibold text-foreground/70">
                <span className="text-2xl">{l.flag}</span>
                {l.name}
                <span className="text-xs font-normal text-muted-foreground">{l.learners} learners</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How */}
      <section id="how" className="mx-auto max-w-7xl px-5 py-24">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">How it works</p>
          <h2 className="mt-2 font-display text-4xl font-bold sm:text-5xl text-balance">Three things you've never seen in a language app.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <FeatureCard
            tone="primary"
            emoji="🍿"
            title="An infinite feed, in the language you crave"
            body="Anime clips. Football reactions. Cooking shorts. We curate authentic creators in your target language — not staged textbook dialogue."
          />
          <FeatureCard
            tone="coral"
            emoji="🤖"
            title="An AI tutor that lives inside the video"
            body="Tap any word for instant translation, grammar notes, and worked examples. Imi explains it the way a fluent friend would."
          />
          <FeatureCard
            tone="electric"
            emoji="📈"
            title="Difficulty that grows with you"
            body="Your feed gets harder as you do. Vocabulary you've mastered fades out. New words sneak in just past your edge."
          />
        </div>
      </section>

      {/* Languages */}
      <section id="languages" className="mx-auto max-w-7xl px-5 pb-24">
        <div className="rounded-[2.5rem] bg-mesh p-8 sm:p-14">
          <h2 className="max-w-2xl font-display text-4xl font-bold text-balance">Ten languages. Millions of clips. One feed.</h2>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {LANGUAGES.map((l) => (
              <div key={l.code} className="flex items-center gap-2 rounded-full bg-card/90 px-4 py-2.5 text-sm font-semibold shadow-sm backdrop-blur">
                <span className="text-lg">{l.flag}</span> {l.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="love" className="mx-auto max-w-7xl px-5 pb-24">
        <h2 className="mb-10 max-w-2xl font-display text-4xl font-bold text-balance">Learners who stopped quitting.</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative rounded-3xl border border-border bg-card p-6 shadow-pop"
            >
              <div className="absolute -top-3 left-6 grid h-6 w-6 place-items-center rounded-full bg-lime text-xs">"</div>
              <p className="text-base leading-relaxed">{t.quote}</p>
              <div className="mt-5 flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full" />
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-foreground p-10 text-background sm:p-16">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/40 blur-3xl" />
          <div className="absolute -bottom-24 -left-10 h-80 w-80 rounded-full bg-coral/40 blur-3xl" />
          <div className="relative">
            <h2 className="max-w-2xl font-display text-4xl font-bold sm:text-6xl text-balance">Your feed is about to get a lot more useful.</h2>
            <p className="mt-4 max-w-xl text-background/70">Free forever. No streak-shaming. Just videos you actually want to watch.</p>
            <Link
              to="/onboarding"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-7 py-4 text-base font-semibold text-ink shadow-float transition hover:scale-[1.02]"
            >
              <Sparkles size={16} /> Start learning — it's free
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        Made with 🌶️ for curious humans. © {new Date().getFullYear()} Imerso.
      </footer>
    </div>
  );
}

function FeatureCard({ tone, emoji, title, body }: { tone: "primary" | "coral" | "electric"; emoji: string; title: string; body: string }) {
  const toneBg = tone === "primary" ? "bg-primary/10" : tone === "coral" ? "bg-coral/15" : "bg-electric/15";
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-float"
    >
      <div className={`mb-5 grid h-14 w-14 place-items-center rounded-2xl text-3xl ${toneBg}`}>{emoji}</div>
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-foreground/70">{body}</p>
    </motion.div>
  );
}

function PhoneMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: -3 }}
      transition={{ type: "spring", stiffness: 80, damping: 16 }}
      className="relative mx-auto"
    >
      <div className="relative h-[620px] w-[300px] rounded-[3rem] border-[10px] border-foreground bg-foreground p-1 shadow-float">
        <div className="absolute left-1/2 top-2 z-20 h-6 w-28 -translate-x-1/2 rounded-full bg-foreground" />
        <div
          className="relative h-full w-full overflow-hidden rounded-[2.3rem]"
          style={{ background: "linear-gradient(160deg,#1f1147,#6D5EF9 60%,#FF6B6B)" }}
        >
          {/* Fake content */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 text-white/80">
            <div className="text-xs font-semibold">For You</div>
            <div className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-semibold backdrop-blur">🇯🇵 JP · B1</div>
          </div>

          <div className="absolute bottom-0 left-0 right-20 p-5 text-white">
            <div className="mb-3 flex items-center gap-2">
              <img src="https://i.pravatar.cc/60?img=12" className="h-9 w-9 rounded-full ring-2 ring-white/40" alt="" />
              <div>
                <div className="text-sm font-semibold">@kenji.tokyo</div>
                <div className="text-[11px] text-white/70">Travel · 32s</div>
              </div>
            </div>
            <div className="text-base leading-snug font-display">
              東京の<span className="rounded-md bg-lime/90 px-1 text-ink">夜</span>が一番きれいだと思う。
            </div>
            <div className="mt-1 text-[11px] text-white/70">I think Tokyo nights are the most beautiful.</div>
          </div>

          <div className="absolute bottom-6 right-3 flex flex-col items-center gap-4 text-white">
            <SideBtn icon={<Heart size={18} fill="currentColor" />} label="342K" />
            <SideBtn icon={<MessageCircle size={18} />} label="1.2K" />
            <SideBtn icon={<Bookmark size={18} />} label="Save" />
          </div>

          {/* AI bubble */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute right-4 top-24 max-w-[180px] rounded-2xl rounded-tr-sm bg-white p-3 text-[11px] text-ink shadow-float"
          >
            <div className="mb-1 flex items-center gap-1 text-[10px] font-semibold text-primary">
              <Sparkles size={10} /> Imi
            </div>
            「きれい」means <b>beautiful</b> or <b>clean</b> — used here as an i-adjective.
          </motion.div>
        </div>
      </div>

      {/* Floating word card */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="absolute -left-10 top-32 w-44 rotate-[-6deg] rounded-2xl border border-border bg-card p-3 shadow-float"
      >
        <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">Word of the day</div>
        <div className="mt-1 font-display text-2xl font-bold">きれい</div>
        <div className="text-xs text-muted-foreground">beautiful · /ki.ɾeː/</div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-primary to-coral" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute -right-8 bottom-24 w-40 rotate-[5deg] rounded-2xl border border-border bg-card p-3 shadow-float"
      >
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-lime text-base">🔥</div>
          <div>
            <div className="font-display text-lg font-bold leading-none">28</div>
            <div className="text-[11px] text-muted-foreground">day streak</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function SideBtn({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="grid h-10 w-10 place-items-center rounded-full bg-white/15 backdrop-blur">{icon}</div>
      <div className="text-[10px] font-semibold">{label}</div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Flame, Clock, BookHeart, Trophy, Share2, Settings } from "lucide-react";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "You — Imerso" }, { name: "description", content: "Your immersion stats and achievements." }] }),
  component: ProfilePage,
});

const week = [
  { d: "M", v: 0.5 },
  { d: "T", v: 0.8 },
  { d: "W", v: 0.4 },
  { d: "T", v: 1.0 },
  { d: "F", v: 0.7 },
  { d: "S", v: 0.9 },
  { d: "S", v: 0.6 },
];

const badges = [
  { emoji: "🌶️", name: "Spice rookie", desc: "First week done" },
  { emoji: "🔥", name: "On fire", desc: "30-day streak" },
  { emoji: "🌙", name: "Night owl", desc: "10 sessions past midnight" },
  { emoji: "🧠", name: "Word collector", desc: "200 words mastered" },
  { emoji: "🎌", name: "Globetrotter", desc: "3 languages dabbled" },
  { emoji: "✨", name: "Imi's favorite", desc: "100 AI questions" },
];

function ProfilePage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-3xl px-5 pb-32 pt-8">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src="https://i.pravatar.cc/120?img=22" className="h-16 w-16 rounded-2xl ring-4 ring-primary/20" alt="" />
              <div className="absolute -bottom-1.5 -right-1.5 rounded-full bg-lime px-1.5 py-0.5 text-[10px] font-bold text-ink">B1</div>
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold">Sofia Ramos</h1>
              <p className="text-sm text-muted-foreground">@sofiaramos · Joined Mar 2026</p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-base">🇪🇸 🇯🇵 🇫🇷</span>
                <span className="text-xs text-muted-foreground">learning</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="grid h-10 w-10 place-items-center rounded-full bg-card shadow-pop"><Share2 size={16} /></button>
            <button className="grid h-10 w-10 place-items-center rounded-full bg-card shadow-pop"><Settings size={16} /></button>
          </div>
        </div>

        {/* Hero stat */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mt-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-[oklch(0.6_0.22_320)] to-coral p-7 text-primary-foreground shadow-float"
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold opacity-90"><Flame size={16} /> Current streak</div>
              <div className="mt-1 font-display text-7xl font-bold leading-none">28</div>
              <div className="mt-1 text-sm opacity-80">days · longest 41</div>
            </div>
            <div className="text-7xl">🔥</div>
          </div>
        </motion.div>

        {/* Stat row */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          <Mini icon={<Clock size={16} />} value="42h" label="immersed" tone="primary" />
          <Mini icon={<BookHeart size={16} />} value="247" label="words" tone="coral" />
          <Mini icon={<Trophy size={16} />} value="12" label="badges" tone="lime" />
        </div>

        {/* Week chart */}
        <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-pop">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">This week</h2>
            <span className="text-xs text-muted-foreground">4.8h immersed</span>
          </div>
          <div className="mt-6 flex h-40 items-end justify-between gap-2">
            {week.map((d, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${d.v * 100}%` }}
                  transition={{ delay: i * 0.05, type: "spring", stiffness: 120, damping: 18 }}
                  className="w-full rounded-xl bg-gradient-to-t from-primary to-coral"
                />
                <div className="text-[11px] font-semibold text-muted-foreground">{d.d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Language progress */}
        <h2 className="mt-10 font-display text-2xl font-bold">Your languages</h2>
        <div className="mt-4 space-y-3">
          <LangProgress flag="🇪🇸" name="Spanish" level="B1" pct={0.62} note="183 words · 28h" tone="primary" />
          <LangProgress flag="🇯🇵" name="Japanese" level="A2" pct={0.34} note="42 words · 9h" tone="coral" />
          <LangProgress flag="🇫🇷" name="French" level="A1" pct={0.12} note="22 words · 5h" tone="electric" />
        </div>

        {/* Badges */}
        <h2 className="mt-10 font-display text-2xl font-bold">Achievements</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {badges.map((b, i) => (
            <motion.div
              key={b.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -3 }}
              className="rounded-3xl border border-border bg-card p-5 text-center shadow-pop"
            >
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary/15 to-coral/15 text-3xl">{b.emoji}</div>
              <div className="mt-3 font-display text-sm font-bold">{b.name}</div>
              <div className="text-[11px] text-muted-foreground">{b.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function Mini({ icon, value, label, tone }: { icon: React.ReactNode; value: string; label: string; tone: "primary" | "coral" | "lime" }) {
  const bg = tone === "primary" ? "bg-primary/10 text-primary" : tone === "coral" ? "bg-coral/15 text-coral" : "bg-lime/30 text-ink";
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-pop">
      <div className={`mb-2 inline-grid h-7 w-7 place-items-center rounded-lg ${bg}`}>{icon}</div>
      <div className="font-display text-xl font-bold">{value}</div>
      <div className="text-[11px] text-muted-foreground">{label}</div>
    </div>
  );
}

function LangProgress({ flag, name, level, pct, note, tone }: { flag: string; name: string; level: string; pct: number; note: string; tone: "primary" | "coral" | "electric" }) {
  const bar = tone === "primary" ? "from-primary to-[oklch(0.7_0.22_320)]" : tone === "coral" ? "from-coral to-[oklch(0.78_0.18_50)]" : "from-electric to-primary";
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-pop">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-3xl">{flag}</div>
          <div>
            <div className="font-display text-base font-semibold">{name}</div>
            <div className="text-xs text-muted-foreground">{note}</div>
          </div>
        </div>
        <span className="rounded-full bg-foreground px-2.5 py-1 text-[11px] font-bold text-background">{level}</span>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
        <motion.div initial={{ width: 0 }} whileInView={{ width: `${pct * 100}%` }} viewport={{ once: true }} className={`h-full rounded-full bg-gradient-to-r ${bar}`} />
      </div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Flame, Target, Trophy, RotateCw, Check, X } from "lucide-react";
import { VOCAB } from "@/lib/mock";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/vocabulary")({
  head: () => ({ meta: [{ title: "Vocabulary — Imerso" }, { name: "description", content: "Your word deck and daily progress." }] }),
  component: VocabPage,
});

function VocabPage() {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = VOCAB[i];
  function nextCard() { setFlipped(false); setI((p) => (p + 1) % VOCAB.length); }

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl px-5 pb-32 pt-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Today</p>
            <h1 className="font-display text-4xl font-bold sm:text-5xl">Your word deck</h1>
          </div>
          <div className="hidden text-right text-sm text-muted-foreground sm:block">
            6 words · 2 due now
          </div>
        </div>

        {/* Stat tiles */}
        <div className="mt-8 grid grid-cols-3 gap-3">
          <StatTile tone="coral" icon={<Flame size={20} />} value="28" label="day streak" />
          <StatTile tone="primary" icon={<Target size={20} />} value="12 / 20" label="daily goal" progress={0.6} />
          <StatTile tone="lime" icon={<Trophy size={20} />} value="247" label="words mastered" />
        </div>

        {/* Flashcard */}
        <div className="relative mt-10">
          <p className="mb-3 text-center text-xs uppercase tracking-wider text-muted-foreground">Tap card to flip</p>
          <div className="relative mx-auto h-72 max-w-sm" style={{ perspective: 1200 }}>
            <motion.div
              key={card.word}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              onClick={() => setFlipped((f) => !f)}
              style={{ transformStyle: "preserve-3d" }}
              className="relative h-full w-full cursor-pointer"
            >
              <Face>
                <div className="text-3xl">{card.lang}</div>
                <div className="mt-4 font-display text-6xl font-bold">{card.word}</div>
                <div className="mt-3 text-sm text-muted-foreground">tap to reveal</div>
              </Face>
              <Face back>
                <div className="text-3xl">{card.lang}</div>
                <div className="mt-4 font-display text-4xl font-bold">{card.meaning}</div>
                <div className="mt-2 text-sm text-muted-foreground italic">"{card.word}"</div>
              </Face>
            </motion.div>
          </div>

          <div className="mx-auto mt-6 flex max-w-sm items-center justify-between gap-3">
            <ActionBtn tone="coral" icon={<X size={18} />} label="Again" onClick={nextCard} />
            <button onClick={() => setFlipped((f) => !f)} className="grid h-12 w-12 place-items-center rounded-full bg-card text-foreground/70 shadow-pop">
              <RotateCw size={18} />
            </button>
            <ActionBtn tone="lime" icon={<Check size={18} />} label="Got it" onClick={nextCard} />
          </div>
        </div>

        {/* All words */}
        <h2 className="mt-14 font-display text-2xl font-bold">All your words</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {VOCAB.map((v) => (
            <motion.div
              key={v.word}
              whileHover={{ y: -2 }}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-pop"
            >
              <ProgressRing value={v.mastery} />
              <div className="min-w-0 flex-1">
                <div className="font-display text-lg font-semibold">{v.lang} {v.word}</div>
                <div className="truncate text-sm text-muted-foreground">{v.meaning}</div>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-coral/15 px-2.5 py-1 text-xs font-semibold text-coral">
                <Flame size={12} /> {v.streak}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function Face({ children, back }: { children: React.ReactNode; back?: boolean }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center rounded-[2rem] border border-border p-6 text-center shadow-float ${back ? "bg-gradient-to-br from-primary to-coral text-primary-foreground" : "bg-card"}`}
      style={{ backfaceVisibility: "hidden", transform: back ? "rotateY(180deg)" : undefined }}
    >
      {children}
    </div>
  );
}

function StatTile({ tone, icon, value, label, progress }: { tone: "primary" | "coral" | "lime"; icon: React.ReactNode; value: string; label: string; progress?: number }) {
  const bg = tone === "primary" ? "bg-primary/10 text-primary" : tone === "coral" ? "bg-coral/15 text-coral" : "bg-lime/25 text-ink";
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-pop">
      <div className={`grid h-9 w-9 place-items-center rounded-xl ${bg}`}>{icon}</div>
      <div className="mt-3 font-display text-2xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
      {progress !== undefined && (
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <motion.div initial={{ width: 0 }} animate={{ width: `${progress * 100}%` }} className="h-full rounded-full bg-gradient-to-r from-primary to-coral" />
        </div>
      )}
    </div>
  );
}

function ActionBtn({ tone, icon, label, onClick }: { tone: "coral" | "lime"; icon: React.ReactNode; label: string; onClick: () => void }) {
  const bg = tone === "lime" ? "bg-lime text-ink" : "bg-coral text-primary-foreground";
  return (
    <motion.button whileTap={{ scale: 0.94 }} onClick={onClick} className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-pop ${bg}`}>
      {icon} {label}
    </motion.button>
  );
}

function ProgressRing({ value }: { value: number }) {
  const r = 18; const c = 2 * Math.PI * r;
  return (
    <svg width="46" height="46" viewBox="0 0 46 46" className="shrink-0">
      <circle cx="23" cy="23" r={r} stroke="currentColor" strokeWidth="4" className="text-muted" fill="none" />
      <circle cx="23" cy="23" r={r} stroke="currentColor" strokeWidth="4" className="text-primary" fill="none" strokeDasharray={c} strokeDashoffset={c - value * c} strokeLinecap="round" transform="rotate(-90 23 23)" />
      <text x="23" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">{Math.round(value * 100)}</text>
    </svg>
  );
}

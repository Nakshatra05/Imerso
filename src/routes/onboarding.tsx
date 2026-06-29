import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { INTERESTS, LANGUAGES } from "@/lib/mock";

export const Route = createFileRoute("/onboarding")({
  head: () => ({ meta: [{ title: "Set up Imerso" }, { name: "description", content: "Tell us what you love. We'll build your feed." }] }),
  component: Onboarding,
});

const steps = ["Native", "Target", "Interests", "Ready"] as const;

function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [native, setNative] = useState("en");
  const [target, setTarget] = useState("es");
  const [interests, setInterests] = useState<string[]>(["Food", "Travel", "Music"]);

  function next() {
    if (step === steps.length - 1) navigate({ to: "/feed" });
    else setStep((s) => s + 1);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-mesh opacity-60" />

      <header className="mx-auto flex max-w-3xl items-center justify-between px-5 py-6">
        <div className="font-display text-lg font-bold">Imerso</div>
        <div className="flex items-center gap-1.5">
          {steps.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all ${i <= step ? "w-8 bg-primary" : "w-4 bg-border"}`} />
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 pb-32 pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            {step === 0 && (
              <StepLanguage
                title="What do you speak?"
                subtitle="We'll explain new words in this language."
                selected={native}
                onSelect={setNative}
              />
            )}
            {step === 1 && (
              <StepLanguage
                title="What do you want to learn?"
                subtitle="Pick one for now. You can add more later."
                selected={target}
                exclude={native}
                onSelect={setTarget}
                accent
              />
            )}
            {step === 2 && (
              <StepInterests selected={interests} onToggle={(i) => setInterests((p) => p.includes(i) ? p.filter(x => x !== i) : [...p, i])} />
            )}
            {step === 3 && (
              <StepReady native={native} target={target} interests={interests} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <div className="fixed inset-x-0 bottom-0 border-t border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-5 py-4">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="rounded-full px-4 py-2.5 text-sm font-medium text-foreground/70 disabled:opacity-30"
          >
            Back
          </button>
          <button
            onClick={next}
            disabled={step === 2 && interests.length < 2}
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-float disabled:opacity-40"
          >
            {step === steps.length - 1 ? "Open my feed" : "Continue"}
            <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function StepLanguage({ title, subtitle, selected, onSelect, exclude, accent }: { title: string; subtitle: string; selected: string; onSelect: (c: string) => void; exclude?: string; accent?: boolean }) {
  return (
    <div>
      <h1 className="font-display text-4xl font-bold sm:text-5xl text-balance">{title}</h1>
      <p className="mt-2 text-foreground/60">{subtitle}</p>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {LANGUAGES.filter((l) => l.code !== exclude).map((l) => {
          const active = l.code === selected;
          return (
            <motion.button
              key={l.code}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(l.code)}
              className={`relative flex items-center gap-3 overflow-hidden rounded-2xl border p-4 text-left transition ${active ? `border-transparent ${accent ? "bg-gradient-to-br from-primary to-coral text-primary-foreground" : "bg-foreground text-background"} shadow-float` : "border-border bg-card hover:border-primary/40"}`}
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-background/10 text-2xl">{l.flag}</div>
              <div className="min-w-0">
                <div className="font-display text-base font-semibold">{l.name}</div>
                <div className={`text-[11px] ${active ? "opacity-80" : "text-muted-foreground"}`}>{l.learners} learners</div>
              </div>
              {active && <Check className="ml-auto" size={18} />}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StepInterests({ selected, onToggle }: { selected: string[]; onToggle: (i: string) => void }) {
  return (
    <div>
      <h1 className="font-display text-4xl font-bold sm:text-5xl text-balance">What do you actually watch?</h1>
      <p className="mt-2 text-foreground/60">Pick at least 2. Your feed will lean into these.</p>
      <div className="mt-8 flex flex-wrap gap-2.5">
        {INTERESTS.map((it) => {
          const active = selected.includes(it.label);
          return (
            <motion.button
              key={it.label}
              whileTap={{ scale: 0.95 }}
              onClick={() => onToggle(it.label)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition ${active ? "border-transparent bg-foreground text-background shadow-pop" : "border-border bg-card hover:border-primary/40"}`}
            >
              <span className="text-lg">{it.emoji}</span> {it.label}
              {active && <Check size={14} />}
            </motion.button>
          );
        })}
      </div>
      <div className="mt-6 text-xs text-muted-foreground">{selected.length} selected</div>
    </div>
  );
}

function StepReady({ native, target, interests }: { native: string; target: string; interests: string[] }) {
  const t = LANGUAGES.find((l) => l.code === target)!;
  const n = LANGUAGES.find((l) => l.code === native)!;
  return (
    <div className="text-center">
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 200 }} className="mx-auto grid h-24 w-24 place-items-center rounded-[2rem] bg-gradient-to-br from-primary to-coral text-5xl shadow-float">
        🎉
      </motion.div>
      <h1 className="mt-6 font-display text-4xl font-bold sm:text-5xl text-balance">You're all set.</h1>
      <p className="mt-2 text-foreground/60">We're brewing your first feed in {t.name}.</p>

      <div className="mx-auto mt-8 max-w-md rounded-3xl border border-border bg-card p-5 text-left shadow-pop">
        <Row label="Native" value={`${n.flag} ${n.name}`} />
        <Row label="Learning" value={`${t.flag} ${t.name}`} />
        <Row label="Interests" value={interests.join(" · ")} />
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border py-3 last:border-0">
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold">{value}</span>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, Send, BookOpen, MessageSquareQuote, Lightbulb } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/ai")({
  head: () => ({ meta: [{ title: "Ask Imi — Imerso" }, { name: "description", content: "Your AI immersion tutor." }] }),
  component: AIPage,
});

type Msg = { role: "user" | "ai"; text: string };

const seed: Msg[] = [
  { role: "ai", text: "Hey Sofia! Want to dig into something you watched today, or learn a phrase you've been hearing?" },
];

const presets = [
  { icon: BookOpen, label: "Explain a grammar rule" },
  { icon: MessageSquareQuote, label: "Translate a phrase" },
  { icon: Lightbulb, label: "Give me an example sentence" },
];

function AIPage() {
  const [msgs, setMsgs] = useState(seed);
  const [input, setInput] = useState("");

  function send(text: string) {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => setMsgs((m) => [...m, {
      role: "ai",
      text: "Sure — here's a quick break-down. In Spanish, verbs ending in '-amos' mean 'we ___'. So 'preparamos' = 'we prepare'. Want me to drill you with three more like it?"
    }]), 600);
  }

  return (
    <AppShell>
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col px-5 pb-32 pt-8">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary via-[oklch(0.62_0.22_320)] to-coral text-primary-foreground shadow-float">
            <Sparkles size={20} />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">Imi</h1>
            <p className="text-xs text-muted-foreground">Always-on language tutor · usually replies in 1s</p>
          </div>
        </div>

        <div className="mt-8 flex-1 space-y-4">
          {msgs.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={m.role === "user" ? "max-w-[80%] rounded-3xl rounded-tr-md bg-primary px-4 py-3 text-sm text-primary-foreground shadow-pop" : "max-w-[85%] rounded-3xl rounded-tl-md border border-border bg-card px-4 py-3 text-sm shadow-pop"}>
                {m.text}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 grid gap-2 sm:grid-cols-3">
          {presets.map((p) => (
            <button
              key={p.label}
              onClick={() => send(p.label)}
              className="group flex items-center gap-2 rounded-2xl border border-border bg-card p-3 text-left text-xs font-medium shadow-pop transition hover:border-primary"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary"><p.icon size={14} /></span>
              {p.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); send(input); }}
          className="mt-3 flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-float"
        >
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask Imi anything…" className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          <button type="submit" className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground"><Send size={16} /></button>
        </form>
      </div>
    </AppShell>
  );
}

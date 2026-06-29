import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Send, X } from "lucide-react";
import { useState } from "react";

type Msg = { role: "user" | "ai"; text: string };

const seed: Msg[] = [
  { role: "ai", text: "Hey! I'm Imi 👋 — I'll help you crack any phrase you see. What should we look at?" },
];

const suggestions = [
  "What does this phrase mean?",
  "Explain this grammar.",
  "Give another example.",
];

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>(seed);
  const [input, setInput] = useState("");

  function send(text: string) {
    if (!text.trim()) return;
    const userMsg: Msg = { role: "user", text };
    setMsgs((m) => [...m, userMsg]);
    setInput("");
    setTimeout(() => {
      setMsgs((m) => [
        ...m,
        {
          role: "ai",
          text:
            text.toLowerCase().includes("grammar")
              ? "Quick take: in Spanish, '-amos' on a verb stem means 'we ___'. So 'preparamos' = 'we prepare'. Same family: hablamos, comemos, vivimos."
              : "Great question! '" +
                text.split(" ").slice(0, 3).join(" ") +
                "…' usually appears in casual speech. Want me to break it down word-by-word?",
        },
      ]);
    }, 600);
  }

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-primary via-[oklch(0.65_0.22_310)] to-coral text-primary-foreground shadow-float"
        aria-label="Open AI assistant"
      >
        <Sparkles size={22} />
        <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-lime text-[10px] font-bold text-ink">AI</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-end bg-black/40 p-0 sm:p-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="glass flex h-[80vh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl"
            >
              <div className="flex items-center justify-between border-b border-border/60 p-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-br from-primary to-coral text-primary-foreground">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <div className="font-display text-sm font-semibold">Imi</div>
                    <div className="text-[11px] text-muted-foreground">Your immersion buddy</div>
                  </div>
                </div>
                <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted">
                  <X size={16} />
                </button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {msgs.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={
                        m.role === "user"
                          ? "max-w-[80%] rounded-2xl rounded-tr-md bg-primary px-3.5 py-2 text-sm text-primary-foreground"
                          : "max-w-[85%] rounded-2xl rounded-tl-md bg-muted px-3.5 py-2 text-sm"
                      }
                    >
                      {m.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-2 border-t border-border/60 p-3">
                <div className="flex flex-wrap gap-1.5">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-full border border-border bg-card/60 px-2.5 py-1 text-[11px] hover:border-primary hover:text-primary"
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <form
                  onSubmit={(e) => { e.preventDefault(); send(input); }}
                  className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask Imi anything…"
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                  <button type="submit" className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Send size={14} />
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

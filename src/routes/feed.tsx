import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { useState } from "react";
import { Heart, MessageCircle, Bookmark, Share2, Languages, Sparkles, ChevronUp, Volume2, Pause, Play } from "lucide-react";
import { FEED, type Video } from "@/lib/mock";
import { AppShell } from "@/components/AppShell";
import { AIAssistant } from "@/components/AIAssistant";

export const Route = createFileRoute("/feed")({
  head: () => ({ meta: [{ title: "For You — Imerso" }, { name: "description", content: "Your personalized immersion feed." }] }),
  component: FeedPage,
});

function FeedPage() {
  const [idx, setIdx] = useState(0);
  const y = useMotionValue(0);
  const opacity = useTransform(y, [-200, 0, 200], [0.4, 1, 0.4]);

  function go(delta: number) {
    setIdx((i) => Math.min(FEED.length - 1, Math.max(0, i + delta)));
  }

  const video = FEED[idx];

  return (
    <AppShell dark>
      <div className="relative min-h-screen overflow-hidden">
        {/* Top bar */}
        <div className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 pt-5">
          <div className="flex items-center gap-2 text-white">
            <button className="rounded-full px-3 py-1.5 text-sm font-semibold text-white/60">Following</button>
            <button className="rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold backdrop-blur">For You</button>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
              {video.flag} {video.language} · {video.difficulty}
            </span>
          </div>
        </div>

        {/* Progress dots */}
        <div className="fixed left-2 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 sm:flex">
          {FEED.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`w-1 rounded-full transition-all ${i === idx ? "h-8 bg-white" : "h-3 bg-white/30"}`}
            />
          ))}
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 240, damping: 28 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.y < -80) go(1);
              else if (info.offset.y > 80) go(-1);
            }}
            style={{ y, opacity }}
            className="absolute inset-0"
          >
            <VideoStage video={video} />
          </motion.div>
        </AnimatePresence>

        {/* Swipe hint */}
        <motion.div
          initial={{ opacity: 0.6, y: 0 }}
          animate={{ opacity: [0.5, 1, 0.5], y: [0, -4, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="fixed bottom-28 left-1/2 z-20 -translate-x-1/2 select-none rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/80 backdrop-blur"
        >
          <ChevronUp size={12} className="mr-1 inline" /> Swipe for next
        </motion.div>

        <AIAssistant />
      </div>
    </AppShell>
  );
}

function VideoStage({ video }: { video: Video }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showVocab, setShowVocab] = useState(false);
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative h-screen w-full" style={{ background: video.bg }}>
      {/* film grain */}
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-30 mix-blend-overlay" />

      {/* center play/pause */}
      <button onClick={() => setPaused(p => !p)} className="absolute inset-0 flex items-center justify-center">
        <AnimatePresence>
          {paused && (
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} className="grid h-20 w-20 place-items-center rounded-full bg-white/20 text-white backdrop-blur">
              <Play size={32} />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* AI explanation bubble */}
      <motion.button
        onClick={() => setShowVocab(true)}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="absolute left-4 top-24 max-w-[80%] rounded-2xl rounded-tl-sm bg-white p-3.5 text-left text-ink shadow-float sm:left-12"
      >
        <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold text-primary">
          <Sparkles size={11} /> Word of the day · tap to learn
        </div>
        <div className="font-display text-2xl font-bold leading-none">{video.highlight.word}</div>
        <div className="mt-1 text-xs text-muted-foreground">{video.highlight.phonetic} · {video.highlight.meaning}</div>
      </motion.button>

      {/* Bottom caption */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 pb-32 pr-20 text-white">
        <div className="mb-3 flex items-center gap-3">
          <img src={video.avatar} alt="" className="h-11 w-11 rounded-full ring-2 ring-white/40" />
          <div>
            <div className="font-display text-base font-semibold">{video.creator}</div>
            <div className="text-xs text-white/70">{video.handle} · {video.topic}</div>
          </div>
          <button className="ml-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-ink">Follow</button>
        </div>

        <p className="font-display text-lg leading-snug">
          {video.caption.split(video.highlight.word).map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && (
                <button onClick={() => setShowVocab(true)} className="rounded-md bg-lime/90 px-1 py-0.5 text-ink">
                  {video.highlight.word}
                </button>
              )}
            </span>
          ))}
        </p>

        <AnimatePresence>
          {showTranslation && (
            <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-2 text-sm italic text-white/80">
              {video.translation}
            </motion.p>
          )}
        </AnimatePresence>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
          <span className="rounded-full bg-white/20 px-2.5 py-1 font-semibold backdrop-blur">#{video.topic.toLowerCase()}</span>
          <span className="rounded-full bg-white/20 px-2.5 py-1 font-semibold backdrop-blur">#imerso</span>
          <span className="rounded-full bg-lime/90 px-2.5 py-1 font-semibold text-ink">Level {video.difficulty}</span>
        </div>
      </div>

      {/* Side actions */}
      <div className="absolute bottom-32 right-3 z-10 flex flex-col items-center gap-5 text-white">
        <SideAction icon={<Heart size={26} fill={liked ? "currentColor" : "none"} className={liked ? "text-coral" : ""} />} label={video.likes} onClick={() => setLiked(l => !l)} />
        <SideAction icon={<MessageCircle size={26} />} label="2.4K" />
        <SideAction icon={<Bookmark size={26} fill={saved ? "currentColor" : "none"} className={saved ? "text-lime" : ""} />} label="Save" onClick={() => setSaved(s => !s)} />
        <SideAction icon={<Share2 size={24} />} label="Share" />
        <SideAction icon={<Languages size={24} />} label={showTranslation ? "Hide" : "EN"} onClick={() => setShowTranslation(t => !t)} />
        <SideAction icon={<Volume2 size={22} />} label="" />
      </div>

      {/* Vocab popup */}
      <AnimatePresence>
        {showVocab && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-20 flex items-end justify-center bg-black/60 backdrop-blur-sm" onClick={() => setShowVocab(false)}>
            <motion.div
              initial={{ y: 200 }}
              animate={{ y: 0 }}
              exit={{ y: 200 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-t-[2rem] bg-background p-6 pb-10 text-foreground sm:mb-6 sm:rounded-[2rem]"
            >
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-muted" />
              <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">Vocabulary</div>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="font-display text-5xl font-bold">{video.highlight.word}</span>
                <span className="text-sm text-muted-foreground">{video.highlight.phonetic}</span>
              </div>
              <div className="mt-2 text-lg">{video.highlight.meaning}</div>

              <div className="mt-5 rounded-2xl bg-muted p-4">
                <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-primary">
                  <Sparkles size={12} /> Imi explains
                </div>
                <p className="text-sm leading-relaxed">
                  This word shows up constantly in casual conversation. You'll see it again — we'll quiz you in 2 days.
                </p>
              </div>

              <div className="mt-5 flex gap-3">
                <button className="flex-1 rounded-full border border-border py-3 text-sm font-semibold">Already know it</button>
                <button onClick={() => setShowVocab(false)} className="flex-1 rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-pop">Add to deck</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SideAction({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick?: () => void }) {
  return (
    <motion.button whileTap={{ scale: 0.85 }} onClick={onClick} className="flex flex-col items-center gap-1">
      <div className="grid h-11 w-11 place-items-center rounded-full bg-white/15 backdrop-blur">{icon}</div>
      {label && <span className="text-[10px] font-semibold">{label}</span>}
    </motion.button>
  );
}

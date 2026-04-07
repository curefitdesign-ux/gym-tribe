import { motion } from "framer-motion";
import { TrendingUp, Flag, Dumbbell, Sparkles } from "lucide-react";

/* ── data ── */
const MILESTONES = [
  { emoji: "🎯", date: "Mar 2025", text: "Goal achieved: 4× per week", current: true, color: "primary" },
  { emoji: "🌅", date: "Feb 2025", text: "Earned: The Morning Regular", current: false, color: "accent" },
  { emoji: "🏆", date: "Jan 2025", text: "16 sessions, personal best month", current: false, color: "warning" },
  { emoji: "👥", date: "Dec 2024", text: "Joined HSR Layout Tribe", current: false, color: "accent" },
  { emoji: "🚀", date: "Nov 2024", text: "First session", current: false, color: "primary" },
  { emoji: "⭐", date: "Apr 2025", text: "Next: Complete 150 sessions", current: false, color: "muted", upcoming: true },
];

const MOOD_BARS = [
  { label: "Mood", filled: 4, emoji: "😊" },
  { label: "Sleep", filled: 3, emoji: "😴" },
  { label: "Energy", filled: 4, emoji: "⚡" },
];

const INSIGHTS = [
  { emoji: "❤️‍🔥", title: "Heart Rate Recovery", text: "Your recovery time improved 12% this month. Your cardiovascular fitness is building." },
  { emoji: "🌙", title: "Sleep Consistency", text: "You've kept a steady bedtime 5 out of 7 nights. Great for workout performance." },
  { emoji: "🧠", title: "Mental Clarity", text: "Members who train 4×/week report 30% better focus. You're right on track." },
];

const milestoneColorMap: Record<string, { bg: string; border: string; gradient: string }> = {
  primary: { bg: "bg-primary/15", border: "border-primary/30", gradient: "from-primary/20 to-primary/5" },
  accent: { bg: "bg-accent/15", border: "border-accent/30", gradient: "from-accent/20 to-accent/5" },
  warning: { bg: "bg-warning/15", border: "border-warning/30", gradient: "from-warning/20 to-warning/5" },
  muted: { bg: "bg-muted/30", border: "border-border", gradient: "from-muted/20 to-muted/5" },
};

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

/* ── section header helper ── */
const SectionHeader = ({ icon: Icon, label }: { icon: React.ElementType; label: string }) => (
  <div className="flex items-center gap-2 mb-3">
    <div className="w-5 h-5 rounded-md bg-primary/10 flex items-center justify-center">
      <Icon className="w-3 h-3 text-primary" />
    </div>
    <p className="text-[10px] tracking-[2.5px] text-muted-foreground font-body font-bold">
      {label}
    </p>
    <div className="flex-1 h-px bg-gradient-to-r from-primary/20 to-transparent ml-1" />
  </div>
);

const ProfileProgressTab = () => {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="px-5 pt-6 pb-6"
    >
      {/* ─── 1. WEEKLY SNAPSHOT ─── */}
      <motion.div variants={fadeUp}>
        <SectionHeader icon={TrendingUp} label="WEEKLY SNAPSHOT" />
        <div className="glass-panel-solid p-4 border-success/30 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-success/[0.04] to-transparent pointer-events-none" />
          {/* Top row: sessions + streak */}
          <div className="grid grid-cols-2 gap-3 mb-4 relative">
            <div className="text-center">
              <p className="text-[28px] font-display font-extrabold text-foreground">3</p>
              <p className="text-[11px] font-body text-muted-foreground">sessions this week</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5">
                <p className="text-[28px] font-display font-extrabold text-foreground">6w</p>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                </span>
              </div>
              <p className="text-[11px] font-body text-muted-foreground">active streak</p>
            </div>
          </div>

          <div className="border-t border-border/50 pt-3 space-y-3 relative">
            {MOOD_BARS.map((bar) => (
              <div key={bar.label} className="flex items-center gap-3">
                <span className="text-base">{bar.emoji}</span>
                <span className="text-[11px] font-body text-muted-foreground w-12">{bar.label}</span>
                <div className="flex gap-1 flex-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className={`h-3 flex-1 rounded-full transition-all ${
                        i < bar.filled
                          ? "bg-gradient-to-r from-success to-success/70 shadow-[0_0_6px_-1px_hsl(var(--success)/0.4)]"
                          : "bg-muted/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border/50 mt-3 pt-3 flex items-center gap-2 relative">
            <span className="text-base">👏</span>
            <p className="text-[12px] font-body text-muted-foreground">
              <span className="text-foreground font-semibold">4 compliments</span> received this week
            </p>
          </div>
        </div>
      </motion.div>

      {/* ─── 2. MILESTONE TIMELINE ─── */}
      <motion.div variants={fadeUp} className="mt-7">
        <SectionHeader icon={Flag} label="MILESTONE TIMELINE" />
        {MILESTONES.map((ms, i) => {
          const colors = milestoneColorMap[ms.color] || milestoneColorMap.muted;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: ms.upcoming ? 0.4 : 1, x: 0 }}
              transition={{ delay: 0.08 * i }}
              className="flex gap-3.5"
            >
              <div className="flex flex-col items-center">
                <div className={`relative w-9 h-9 rounded-full ${colors.bg} border-[1.5px] ${colors.border} flex items-center justify-center shrink-0`}>
                  <span className="text-sm relative z-10">{ms.emoji}</span>
                  {ms.current && (
                    <span className="absolute inset-0 rounded-full border-2 border-primary/40 animate-pulse-glow" />
                  )}
                </div>
                {i < MILESTONES.length - 1 && (
                  <div
                    className="w-px flex-1 min-h-[20px] my-1"
                    style={{
                      background: ms.upcoming
                        ? "hsl(var(--border) / 0.3)"
                        : "linear-gradient(to bottom, hsl(var(--primary) / 0.4), hsl(var(--accent) / 0.15))",
                    }}
                  />
                )}
              </div>
              <div className={i < MILESTONES.length - 1 ? "pb-4" : ""}>
                <p className="text-[10px] font-body text-muted-foreground mb-0.5">{ms.date}</p>
                <p
                  className={`text-[13px] font-body ${
                    ms.current ? "font-semibold text-foreground" : ms.upcoming ? "font-normal text-text-dim italic" : "font-normal text-muted-foreground"
                  }`}
                >
                  {ms.text}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* ─── 3. PERSONAL RECORD ─── */}
      <motion.div variants={fadeUp} className="mt-7">
        <SectionHeader icon={Dumbbell} label="PERSONAL RECORD" />
        <div className="glass-panel-solid p-5 border-primary/30 relative overflow-hidden">
          <div className="absolute -top-4 -left-4 w-28 h-28 rounded-full bg-primary/[0.06] blur-2xl pointer-events-none" />
          <div className="flex items-start gap-3 relative">
            <div className="relative">
              <div className="absolute inset-0 rounded-full blur-lg bg-warning/15 pointer-events-none scale-150" />
              <span className="text-3xl relative z-10">🏋️</span>
            </div>
            <div className="flex-1">
              <p className="text-lg font-display font-extrabold text-foreground">Deadlift PB</p>
              <p className="text-[28px] font-display font-extrabold text-primary leading-tight shimmer-text">95 kg</p>
              <p className="text-[11px] font-body text-muted-foreground mt-1">Set on March 8, 2025</p>
            </div>
          </div>
          <button className="w-full mt-4 py-2.5 rounded-xl bg-card border border-border text-sm font-body font-semibold text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors active:scale-[0.98]">
            + Add a reflection
          </button>
        </div>
      </motion.div>

      {/* ─── 4. MAGIC MIRROR ─── */}
      <motion.div variants={fadeUp} className="mt-7">
        <SectionHeader icon={Sparkles} label="MAGIC MIRROR" />
        <div className="space-y-2.5">
          {INSIGHTS.map((insight, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="glass-panel-solid p-4 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.03] to-transparent pointer-events-none" />
              <div className="flex items-start gap-3 relative">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center shrink-0">
                  <span className="text-xl">{insight.emoji}</span>
                </div>
                <div>
                  <p className="text-sm font-display font-bold text-foreground mb-1">{insight.title}</p>
                  <p className="text-xs font-body text-muted-foreground leading-relaxed">{insight.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProfileProgressTab;

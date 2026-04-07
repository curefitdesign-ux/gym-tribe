import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trophy, Eye, EyeOff, Tag, Award, Activity, Shield, Calendar, Flame, Zap, BarChart3, MapPin, Users } from "lucide-react";
import profileCover from "@/assets/profile-cover.jpg";
import profile1 from "@/assets/profile-1.jpg";
import ConsistencyRing from "./ConsistencyRing";

/* ── data ── */
const badges = [
  { emoji: "🏋️", label: "The Logfather", description: "Logged workouts for 30 consecutive days without missing a single entry.", earned: "Oct 15, 2024", rarity: "Rare" },
  { emoji: "🥗", label: "The Health Nut", description: "Maintained a balanced diet score above 80% for 8 weeks straight.", earned: "Nov 2, 2024", rarity: "Epic" },
  { emoji: "⏰", label: "Time Traveler", description: "Worked out at 5 different time slots in a single week.", earned: "Sep 28, 2024", rarity: "Uncommon" },
  { emoji: "🔥", label: "Streak Master", description: "Hit a 100-day workout streak. Absolute dedication.", earned: "Dec 1, 2024", rarity: "Legendary" },
];

const tags = [
  "🕡 6:30 AM",
  "💪 Strength",
  "🆕 First-Timer",
  "💻 Tech",
  "📍 New to Bangalore",
];

const privacyDefaults = [
  { label: "Session stats", key: "stats", on: true, icon: BarChart3 },
  { label: "Identity tags", key: "tags", on: true, icon: Tag },
  { label: "Tribe visibility", key: "tribe", on: true, icon: Users },
  { label: "Precise location", key: "location", on: false, icon: MapPin },
];

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

const rarityColor: Record<string, string> = {
  Uncommon: "text-accent",
  Rare: "text-primary",
  Epic: "text-primary",
  Legendary: "text-warning",
};

const rarityGlow: Record<string, string> = {
  Uncommon: "shadow-[0_0_20px_-4px_hsl(var(--accent)/0.4)]",
  Rare: "shadow-[0_0_20px_-4px_hsl(var(--primary)/0.35)]",
  Epic: "shadow-[0_0_24px_-4px_hsl(var(--primary)/0.5)]",
  Legendary: "shadow-[0_0_28px_-4px_hsl(var(--warning)/0.5)]",
};

const rarityRingBg: Record<string, string> = {
  Uncommon: "bg-accent/15 border-accent/30",
  Rare: "bg-primary/15 border-primary/30",
  Epic: "bg-primary/20 border-primary/40",
  Legendary: "bg-warning/15 border-warning/30",
};

const statCards = [
  { value: "108", label: "Sessions", sub: "all time", icon: Calendar, borderColor: "border-t-primary" },
  { value: "9", label: "Month", sub: "sessions", icon: Flame, borderColor: "border-t-accent" },
  { value: "6w", label: "Streak", sub: "active", icon: Zap, borderColor: "border-t-warning" },
];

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

/* ── component ── */
const ProfileIdentityTab = () => {
  const [selectedBadge, setSelectedBadge] = useState<typeof badges[0] | null>(null);
  const [privacy, setPrivacy] = useState(() =>
    Object.fromEntries(privacyDefaults.map((p) => [p.key, p.on]))
  );

  const togglePrivacy = (key: string) =>
    setPrivacy((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <>
      {/* Badge Detail Modal */}
      <AnimatePresence>
        {selectedBadge && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-8"
            onClick={() => setSelectedBadge(null)}
          >
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className={`glass-panel p-6 w-full max-w-sm relative z-10 ${rarityGlow[selectedBadge.rarity] || ""}`}
            >
              <button
                onClick={() => setSelectedBadge(null)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.1 }}
                  className="relative mb-4"
                >
                  <div className={`w-20 h-20 rounded-full border-2 ${rarityRingBg[selectedBadge.rarity]} flex items-center justify-center`}>
                    <span className="text-4xl">{selectedBadge.emoji}</span>
                  </div>
                </motion.div>
                <h3 className="text-lg font-display font-bold text-foreground mb-1">
                  {selectedBadge.label}
                </h3>
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-body font-bold tracking-wider bg-primary/10 border border-primary/20 ${rarityColor[selectedBadge.rarity] || "text-primary"} mb-3`}>
                  <Trophy className="w-3 h-3" /> {selectedBadge.rarity}
                </span>
                <p className="text-sm font-body text-muted-foreground leading-relaxed mb-4">
                  {selectedBadge.description}
                </p>
                <div className="w-full border-t border-border/50 pt-3">
                  <p className="text-[11px] font-body text-text-dim">
                    Earned on <span className="text-foreground font-semibold">{selectedBadge.earned}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div variants={stagger} initial="hidden" animate="visible" className="pb-8">
        {/* ─── 1. HERO ─── */}
        <motion.div variants={fadeUp} className="relative group">
          <motion.div
            className="h-52 w-full overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            style={{ transformOrigin: "center center" }}
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
              const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
              e.currentTarget.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${y}deg) scale(1.02)`;
            }}
            onPointerLeave={(e) => {
              e.currentTarget.style.transform = `perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)`;
            }}
          >
            <img src={profileCover} alt="Cover" className="w-full h-full object-cover transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
          </motion.div>
          <div className="absolute left-5 -bottom-12">
            <div className="w-24 h-24 rounded-full border-[3px] border-background overflow-hidden shadow-xl">
              <img src={profile1} alt="Arjun Mehta" className="w-full h-full object-cover" />
            </div>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="px-5 pt-16 pb-2">
          <p className="text-[10px] tracking-[2px] text-primary font-body font-bold uppercase mb-1">
            The Morning Regular
          </p>
          <h1 className="text-2xl font-display font-extrabold text-foreground leading-tight">
            Arjun Mehta
          </h1>
          <p className="text-sm font-body text-muted-foreground mt-0.5">
            Extrovert • Movie buff
          </p>
          <p className="text-xs font-body text-muted-foreground mt-1">
            @arjun.runs · HSR Layout Morning Crew
          </p>
          <p className="text-sm font-body text-muted-foreground mt-1.5">
            "Still showing up." 🎆💪 #BeastModeOn
          </p>
        </motion.div>

        {/* ─── 2. STATS GRID ─── */}
        <motion.div variants={fadeUp} className="px-5 mt-5">
          <div className="grid grid-cols-3 gap-2.5">
            {statCards.map((stat) => (
              <div
                key={stat.label}
                className={`glass-panel-solid p-3.5 text-center border-t-2 ${stat.borderColor} relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] to-transparent pointer-events-none" />
                <stat.icon className="w-3.5 h-3.5 text-muted-foreground mx-auto mb-1.5" />
                <p className="text-[22px] font-display font-extrabold text-foreground">{stat.value}</p>
                <p className="text-[11px] font-body font-semibold text-muted-foreground mt-0.5">{stat.label}</p>
                <p className="text-[9px] font-body text-text-dim">{stat.sub}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ─── 3. IDENTITY TAGS ─── */}
        <motion.div variants={fadeUp} className="px-5 mt-6">
          <SectionHeader icon={Tag} label="IDENTITY TAGS" />
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-body font-semibold border bg-card border-border text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ─── 4. BADGES EARNED ─── */}
        <motion.div variants={fadeUp} className="px-5 mt-6">
          <SectionHeader icon={Award} label="BADGES EARNED" />
          <div className="grid grid-cols-2 gap-2.5">
            {badges.map((b) => (
              <motion.button
                key={b.label}
                whileTap={{ scale: 0.92 }}
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                onClick={() => setSelectedBadge(b)}
                className={`glass-panel-solid p-4 flex flex-col items-center gap-2 cursor-pointer text-center relative overflow-hidden ${rarityGlow[b.rarity] || ""}`}
              >
                <motion.div
                  className={`w-14 h-14 rounded-full border-[1.5px] ${rarityRingBg[b.rarity]} flex items-center justify-center`}
                  whileTap={{ scale: 1.2, rotate: [0, -8, 8, -4, 0] }}
                  transition={{ type: "spring", stiffness: 500, damping: 12 }}
                >
                  <span className="text-3xl">{b.emoji}</span>
                </motion.div>
                <span className="text-[11px] font-body font-semibold text-foreground leading-tight">
                  {b.label}
                </span>
                <span className={`text-[9px] font-body font-bold tracking-wider ${rarityColor[b.rarity] || "text-primary"}`}>
                  {b.rarity}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* ─── 5. CONSISTENCY SCORE ─── */}
        <motion.div variants={fadeUp} className="px-5 mt-6">
          <SectionHeader icon={Activity} label="CONSISTENCY SCORE" />
          <div className="glass-panel-solid p-5 border-warning/30 flex items-center gap-5">
            <div className="relative">
              <div className="absolute inset-0 rounded-full blur-xl bg-warning/10 pointer-events-none" />
              <ConsistencyRing
                percentage={84}
                size={90}
                strokeWidth={8}
                color="hsl(var(--warning))"
              >
                <span className="text-xl font-display font-extrabold text-foreground">84%</span>
              </ConsistencyRing>
            </div>
            <div className="flex-1 space-y-1.5">
              <p className="text-sm font-body text-foreground font-semibold">2.4 sessions/week avg</p>
              <p className="text-[11px] font-body text-muted-foreground">Member since Nov 2024</p>
              <p className="text-[11px] font-body text-primary font-semibold">Top 20% in your tribe</p>
            </div>
          </div>
        </motion.div>

        {/* ─── 6. PRIVACY CONTROLS ─── */}
        <motion.div variants={fadeUp} className="px-5 mt-6">
          <SectionHeader icon={Shield} label="PRIVACY CONTROLS" />
          <div className="glass-panel-solid overflow-hidden">
            {privacyDefaults.map((item, i) => {
              const ItemIcon = item.icon;
              return (
                <div
                  key={item.key}
                  className={`flex items-center justify-between px-4 py-3.5 ${
                    i < privacyDefaults.length - 1 ? "border-b border-border/50" : ""
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <ItemIcon className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-sm font-body text-foreground">{item.label}</span>
                  </div>
                  <button
                    onClick={() => togglePrivacy(item.key)}
                    className={`w-11 h-6 rounded-full relative transition-colors duration-200 ${
                      privacy[item.key] ? "bg-primary" : "bg-muted"
                    }`}
                  >
                    <div
                      className={`absolute top-0.5 w-5 h-5 rounded-full bg-foreground shadow transition-transform duration-200 ${
                        privacy[item.key] ? "translate-x-[22px]" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default ProfileIdentityTab;

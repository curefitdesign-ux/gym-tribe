import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Users, Compass } from "lucide-react";

/* ── data ── */
const MOMENTS = [
  { emoji: "❄️", text: "You and Karthik both checked in on January 14th, the coldest morning of the year.", date: "Jan 14" },
  { emoji: "🎉", text: "Four members showed up on a holiday Monday. You were one of them.", date: "Feb 3" },
  { emoji: "🔥", text: "This tribe has not missed a collective Monday in six weeks.", date: "Ongoing" },
];

const MEMBERS = [
  {
    name: "Karthik S.",
    init: "K",
    arch: "The Anchor",
    together: 18,
    interests: ["Strength", "Morning"],
    reactions: { "👏": 12, "🔥": 8, "💪": 5, "❤️": 3 },
    color: "primary",
  },
  {
    name: "Meera N.",
    init: "M",
    arch: "The Quiet Consistent",
    together: 12,
    interests: ["Yoga", "Wellness"],
    reactions: { "👏": 9, "🔥": 4, "💪": 7, "❤️": 6 },
    color: "accent",
  },
  {
    name: "Divya R.",
    init: "D",
    arch: "The Comeback",
    together: 7,
    interests: ["Dance", "Cardio"],
    reactions: { "👏": 5, "🔥": 3, "💪": 2, "❤️": 4 },
    color: "warning",
  },
];

const DISCOVER = [
  { name: "Bangalore Morning Crew", members: 24, color: "primary", memberColors: ["primary", "accent", "warning"] },
  { name: "5AM Warriors", members: 18, color: "accent", memberColors: ["accent", "primary", "warning"] },
  { name: "Strength & Coffee", members: 12, color: "warning", memberColors: ["warning", "primary", "accent"] },
];

const colorMap: Record<string, { bg: string; border: string; text: string; btnBg: string; btnBorder: string; avatarBg: string; avatarBorder: string; avatarText: string }> = {
  primary: { bg: "bg-primary/10", border: "border-primary/25", text: "text-primary", btnBg: "bg-primary/10", btnBorder: "border-primary/30", avatarBg: "bg-primary/15", avatarBorder: "border-primary/40", avatarText: "text-primary" },
  accent: { bg: "bg-accent/10", border: "border-accent/25", text: "text-accent", btnBg: "bg-accent/10", btnBorder: "border-accent/30", avatarBg: "bg-accent/15", avatarBorder: "border-accent/40", avatarText: "text-accent" },
  warning: { bg: "bg-warning/10", border: "border-warning/25", text: "text-warning", btnBg: "bg-warning/10", btnBorder: "border-warning/30", avatarBg: "bg-warning/15", avatarBorder: "border-warning/40", avatarText: "text-warning" },
};

const dotColorMap: Record<string, string> = {
  primary: "bg-primary",
  accent: "bg-accent",
  warning: "bg-warning",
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

const ProfileTribeTab = () => {
  const [reacted, setReacted] = useState<Record<string, string | null>>({});

  const handleReaction = (memberName: string, emoji: string) => {
    setReacted((prev) => ({
      ...prev,
      [memberName]: prev[memberName] === emoji ? null : emoji,
    }));
  };

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="px-5 pt-6 pb-6"
    >
      {/* ─── 1. TRIBE MOMENTS ─── */}
      <motion.div variants={fadeUp}>
        <SectionHeader icon={Heart} label="TRIBE MOMENTS" />
        <div className="space-y-2.5">
          {MOMENTS.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="glass-panel-solid p-4 border-l-[3px] border-l-warning relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-warning/[0.04] to-transparent pointer-events-none" />
              <div className="flex items-start gap-3 relative">
                <span className="text-xl shrink-0">{m.emoji}</span>
                <div className="flex-1">
                  <p className="text-xs font-body text-foreground/80 leading-relaxed italic">
                    "{m.text}"
                  </p>
                  <p className="text-[10px] font-body text-text-dim mt-1.5">{m.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ─── 2. YOUR TRIBE ─── */}
      <motion.div variants={fadeUp} className="mt-7">
        <div className="flex items-baseline justify-between mb-1">
          <SectionHeader icon={Users} label="YOUR TRIBE" />
        </div>
        <p className="text-[11px] font-body text-text-dim mb-3">HSR Layout Morning Crew</p>

        <div className="space-y-3">
          {MEMBERS.map((member, i) => {
            const c = colorMap[member.color] || colorMap.primary;
            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * i }}
                className="glass-panel-solid p-4"
              >
                {/* Top row: avatar + info */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative">
                    <div className={`w-11 h-11 rounded-full ${c.avatarBg} border-2 ${c.avatarBorder} flex items-center justify-center shrink-0`}>
                      <span className={`text-[15px] font-display font-extrabold ${c.avatarText}`}>{member.init}</span>
                    </div>
                    {/* Active dot */}
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-success border-2 border-card" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-display font-bold text-foreground">{member.name}</p>
                    <p className="text-[11px] font-body text-muted-foreground">{member.arch}</p>
                  </div>
                  <p className="text-[11px] font-body text-text-dim shrink-0">
                    in same room <span className="text-foreground font-semibold">×{member.together}</span>
                  </p>
                </div>

                {/* Shared interests */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {member.interests.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[10px] font-body font-semibold bg-card border border-border text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Reaction buttons */}
                <div className="flex gap-2">
                  {Object.entries(member.reactions).map(([emoji, count]) => {
                    const isActive = reacted[member.name] === emoji;
                    return (
                      <motion.button
                        key={emoji}
                        whileTap={{ scale: 0.85 }}
                        animate={isActive ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 15 }}
                        onClick={() => handleReaction(member.name, emoji)}
                        className={`relative flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-body border transition-all overflow-hidden ${
                          isActive
                            ? "bg-primary/15 border-primary/40 text-primary"
                            : "bg-card border-border text-muted-foreground hover:border-border/80"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            initial={{ scale: 0, opacity: 0.6 }}
                            animate={{ scale: 3, opacity: 0 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-primary/30 pointer-events-none"
                          />
                        )}
                        <span className="relative">{emoji}</span>
                        <span className="relative">{isActive ? (count as number) + 1 : count}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* ─── 3. DISCOVER MORE ─── */}
      <motion.div variants={fadeUp} className="mt-7">
        <SectionHeader icon={Compass} label="DISCOVER MORE" />
        <div className="space-y-2.5">
          {DISCOVER.map((tribe) => {
            const c = colorMap[tribe.color] || colorMap.primary;
            return (
              <div
                key={tribe.name}
                className="glass-panel-solid p-4 flex items-center justify-between relative overflow-hidden"
              >
                {/* Left accent strip */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl ${dotColorMap[tribe.color] || "bg-primary"}`}
                />
                <div className="pl-2">
                  <p className="text-sm font-display font-bold text-foreground">{tribe.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    {/* Member dot cluster */}
                    <div className="flex -space-x-1">
                      {tribe.memberColors.map((mc, idx) => (
                        <div
                          key={idx}
                          className={`w-3.5 h-3.5 rounded-full ${dotColorMap[mc] || "bg-primary"} border border-card`}
                        />
                      ))}
                    </div>
                    <p className="text-[11px] font-body text-muted-foreground">
                      {tribe.members} members
                    </p>
                  </div>
                </div>
                <button
                  className={`px-4 py-1.5 rounded-full text-[11px] font-body font-bold border ${c.btnBg} ${c.btnBorder} ${c.text} active:scale-95 transition-all`}
                >
                  Join
                </button>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProfileTribeTab;

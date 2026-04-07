import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { Heart } from "lucide-react";
import confetti from "canvas-confetti";
import TribeProfileModal from "./TribeProfileModal";
import tribePriya from "@/assets/tribe-priya.jpg";
import tribeArjun from "@/assets/tribe-arjun.jpg";
import tribeSneha from "@/assets/tribe-sneha.jpg";
import tribeVikram from "@/assets/tribe-vikram.jpg";

interface IdentityRevealStepProps {
  selections: Record<string, any>;
  onFinish: () => void;
}

const goalLabels: Record<string, string> = {
  "lose-weight": "Weight-loss focused",
  "build-muscle": "Strength-focused",
  "stay-fit": "Fitness-minded",
  "performance": "Performance-driven",
  "recover": "Recovery-focused",
  "stress": "Wellness-first",
};

const capabilityLabels: Record<string, string> = {
  starting: "Beginner",
  consistent: "Rising",
  regular: "Committed",
  experienced: "Veteran",
};

const motivationLabels: Record<string, string> = {
  competing: "Competitive spirit",
  together: "Collaborative motivator",
  solo: "Independent trainer",
  energy: "Vibe-driven",
};

const anchorLabels: Record<string, string> = {
  food: "Food enthusiast",
  music: "Music lover",
  travel: "Explorer",
  reading: "Reader",
  gaming: "Gamer",
  creative: "Creative mind",
  spirituality: "Mindful soul",
  "sports-fan": "Sports fan",
};

const cityLabels: Record<string, string> = {
  new: "Recent migrant",
  "1-4": "Settling in",
  "5+": "City veteran",
  born: "Local native",
};

const tribeMembers = [
  {
    name: "Priya K.", initials: "PK",
    avatar: tribePriya,
    archetype: "The Morning Anchor",
    ringColor: "ring-orange-400",
    vibes: ["3× workout buddy", "Same 6:30 AM schedule"],
    streak: 12, matched: true,
    matchPercent: 87,
    sharedTiming: "You both prefer mornings",
    commonInterests: ["Food", "Yoga"],
    trainingOverlap: "Both do strength training",
    sessionsPerWeek: 5,
  },
  {
    name: "Arjun M.", initials: "AM",
    avatar: tribeArjun,
    archetype: "The Evening Regular",
    ringColor: "ring-purple-400",
    vibes: ["Runner & foodie", "Evening sessions"],
    streak: 7, matched: true,
    matchPercent: 82,
    sharedTiming: "You both train in the evenings",
    commonInterests: ["Running", "Music"],
    trainingOverlap: "Both enjoy cardio & HIIT",
    sessionsPerWeek: 4,
  },
  {
    name: "Sneha R.", initials: "SR",
    avatar: tribeSneha,
    archetype: "The Yoga Warrior",
    ringColor: "ring-teal-400",
    vibes: ["Foodie & yoga lover", "Morning sessions"],
    streak: 15, matched: false,
    matchPercent: 76,
    sharedTiming: "You both prefer mornings",
    commonInterests: ["Food", "Wellness"],
    trainingOverlap: "Both focus on recovery & mobility",
    sessionsPerWeek: 6,
  },
  {
    name: "Vikram D.", initials: "VD",
    avatar: tribeVikram,
    archetype: "The Weekend Warrior",
    ringColor: "ring-rose-400",
    vibes: ["Sports fan", "Same energy vibe"],
    streak: 9, matched: false,
    matchPercent: 71,
    sharedTiming: "Similar weekend schedules",
    commonInterests: ["Sports", "Travel"],
    trainingOverlap: "Both like functional training",
    sessionsPerWeek: 3,
  },
];

const tribeMoments = [
  { text: "All four of you checked in on Monday!", icon: "🔥" },
  { text: "3 of you hit leg day together last week", icon: "🦵" },
  { text: "Your tribe burned 12,400 kcal combined!", icon: "⚡" },
];

const quickReactions = ["👋", "😊", "❤️", "😍"];

const matchingCopy = [
  "🔍 Scanning gym check-ins...",
  "⚡ Matching energy levels...",
  "🤝 Finding shared ground...",
  "✨ Your tribe is ready!",
];

const traitEmojis = ["🎯", "💪", "🔥", "🧘", "🌍"];

const silhouetteColors = [
  "hsl(265, 80%, 60%)",  // primary purple
  "hsl(82, 100%, 67%)",  // secondary-brand green
  "hsl(340, 100%, 75%)", // accent pink
  "hsl(265, 60%, 50%)",  // muted purple
];

// Avatar silhouette that drifts in from edge
const AvatarSilhouette = ({ index, progress }: { index: number; progress: number }) => {
  const positions = [
    { startX: -80, startY: -60 },
    { startX: 80, startY: -40 },
    { startX: -60, startY: 60 },
    { startX: 70, startY: 50 },
  ];
  const { startX, startY } = positions[index];
  const color = silhouetteColors[index];
  const converge = Math.min(progress / 80, 1);
  const targetX = Math.cos((index / 4) * Math.PI * 2) * 24;
  const targetY = Math.sin((index / 4) * Math.PI * 2) * 24;

  return (
    <motion.div
      className="absolute flex flex-col items-center"
      style={{ left: "50%", top: "50%" }}
      initial={{ x: startX, y: startY, opacity: 0, scale: 0.4 }}
      animate={{
        x: startX + (targetX - startX) * converge,
        y: startY + (targetY - startY) * converge,
        opacity: Math.min(converge * 1.5, 1),
        scale: 0.4 + converge * 0.6,
      }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Head */}
      <motion.div
        className="rounded-full"
        style={{
          width: 16, height: 16,
          backgroundColor: color,
          boxShadow: `0 0 12px ${color}`,
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.2 }}
      />
      {/* Body */}
      <motion.div
        className="rounded-full mt-0.5"
        style={{
          width: 20, height: 24,
          backgroundColor: color,
          opacity: 0.7,
          borderRadius: "10px 10px 8px 8px",
          boxShadow: `0 0 8px ${color}`,
        }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.2 + 0.1 }}
      />
    </motion.div>
  );
};

// Progress ring SVG
const MatchProgressRing = ({ progress }: { progress: number }) => {
  const size = 160;
  const strokeWidth = 4;
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const dashLength = (progress / 100) * circumference;

  return (
    <svg width={size} height={size} className="absolute inset-0">
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke="hsl(var(--border))" strokeWidth={strokeWidth} opacity={0.3}
      />
      <motion.circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke="hsl(var(--primary))" strokeWidth={strokeWidth}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{
          strokeDasharray: `${dashLength} ${circumference}`,
          filter: "drop-shadow(0 0 6px hsl(var(--primary) / 0.4))",
        }}
        transition={{ duration: 0.3 }}
      />
    </svg>
  );
};
type Phase = "building" | "tribeCards";

const IdentityRevealStep = ({ selections, onFinish }: IdentityRevealStepProps) => {
  const [phase, setPhase] = useState<Phase>("building");
  const [copyIndex, setCopyIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [momentIndex, setMomentIndex] = useState(0);
  const [selectedMember, setSelectedMember] = useState<typeof tribeMembers[0] | null>(null);

  const traits = [
    goalLabels[selections.fitnessGoal] || "Fitness-focused",
    capabilityLabels[selections.capability] || "Active",
    motivationLabels[selections.motivation] || "Self-motivated",
    anchorLabels[selections.energyAnchor] || "Balanced",
    cityLabels[selections.cityTenure] || "Explorer",
  ];

  const fireConfetti = useCallback(() => {
    const colors = ["#a855f7", "#06b6d4", "#f59e0b", "#10b981", "#ec4899"];
    confetti({ particleCount: 80, spread: 90, origin: { y: 0.6 }, colors });
    const end = Date.now() + 1500;
    const frame = () => {
      confetti({ particleCount: 2, angle: 60, spread: 55, origin: { x: 0, y: 0.7 }, colors });
      confetti({ particleCount: 2, angle: 120, spread: 55, origin: { x: 1, y: 0.7 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  // Building phase: progress counter + micro-copy cycling
  useEffect(() => {
    if (phase !== "building") return;
    const timers: NodeJS.Timeout[] = [];
    // Progress counter: 0→100 over 3.2s
    const startTime = Date.now();
    const duration = 3200;
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(Math.round(pct));
      if (elapsed < duration) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    matchingCopy.forEach((_, i) => {
      timers.push(setTimeout(() => setCopyIndex(i), i * 800));
    });
    timers.push(setTimeout(() => {
      fireConfetti();
      setPhase("tribeCards");
    }, 3200));
    return () => timers.forEach(clearTimeout);
  }, [phase, fireConfetti]);

  // Tribe moments carousel
  useEffect(() => {
    if (phase !== "tribeCards") return;
    const interval = setInterval(() => {
      setMomentIndex((prev) => (prev + 1) % tribeMoments.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [phase]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="px-6 pb-6 flex flex-col min-h-[70vh] justify-center"
    >
      <AnimatePresence mode="wait">
        {/* PHASE: Building — Avatar Silhouettes + Progress Ring */}
        {phase === "building" && (
          <motion.div
            key="building"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center flex flex-col items-center"
          >
            {/* Background pulse */}
            <motion.div
              className="absolute w-64 h-64 rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, hsl(var(--primary) / 0.15), transparent 70%)",
              }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Progress ring + silhouettes container */}
            <div className="relative w-40 h-40 mb-8 flex items-center justify-center">
              <MatchProgressRing progress={progress} />

              {/* Avatar silhouettes */}
              {silhouetteColors.map((_, i) => (
                <AvatarSilhouette key={i} index={i} progress={progress} />
              ))}

              {/* Center percentage */}
              <motion.span
                className="absolute font-display text-2xl font-bold text-foreground z-10"
                key={progress}
              >
                {progress}%
              </motion.span>
            </div>

            {/* Cycling micro-copy */}
            <AnimatePresence mode="wait">
              <motion.p
                key={copyIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{
                  opacity: 1, y: 0,
                  scale: copyIndex === matchingCopy.length - 1 ? 1.1 : 1,
                }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="font-display text-lg font-semibold text-foreground tracking-tight"
              >
                {matchingCopy[copyIndex]}
              </motion.p>
            </AnimatePresence>

            {/* Trait pills with emoji icons */}
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {traits.map((trait, i) => (
                <motion.span
                  key={trait}
                  initial={{ opacity: 0, y: 12, scale: 0.8 }}
                  animate={{
                    opacity: copyIndex >= i ? 1 : 0,
                    y: copyIndex >= i ? 0 : 12,
                    scale: copyIndex >= i ? 1 : 0.8,
                  }}
                  transition={{ duration: 0.35, ease: "backOut" }}
                  className="px-3 py-1.5 rounded-xl glass-panel text-xs font-medium text-foreground border-primary/20"
                >
                  {traitEmojis[i] || "✦"} {trait}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}

        {/* PHASE: Tribe Reveal — "It's a Tribe!" */}
        {/* PHASE: Tribe Member Cards */}
        {phase === "tribeCards" && (
          <motion.div
            key="tribeCards"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >
            <div className="fixed top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-6"
            >
              <h2 className="font-display text-2xl font-bold text-foreground mb-1 tracking-tight">
                Your Tribe
              </h2>
              <p className="text-sm text-muted-foreground">The crew that shows up like you.</p>
            </motion.div>

            {/* "You" card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass-panel p-4 rounded-[20px] mb-3 border border-primary/30 relative"
            >
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/15 text-primary text-[10px] font-bold tracking-wide uppercase">
                You
              </div>
              <div className="flex items-center gap-3">
                <div className="w-[60px] h-[60px] rounded-full bg-gradient-primary flex items-center justify-center ring-2 ring-primary/40 shadow-lg shadow-primary/20 shrink-0">
                  <span className="font-display text-base font-bold text-primary-foreground">ME</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display text-sm font-bold text-foreground">You</p>
                  <p className="text-xs text-accent font-medium">
                    {goalLabels[selections.fitnessGoal] || "Fitness Enthusiast"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Ready to crush it with your tribe
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Member cards — clickable */}
            <div className="space-y-3 mb-6">
              {tribeMembers.map((member, i) => (
                <motion.button
                  key={member.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.1 }}
                  className="glass-panel p-4 rounded-[20px] w-full text-left relative"
                  onClick={() => setSelectedMember(member)}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Match % badge */}
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-accent/15 text-accent text-[10px] font-bold tracking-wide">
                    {member.matchPercent}% match
                  </div>

                  <div className="flex items-center gap-3">
                    <div className={`w-[60px] h-[60px] rounded-full overflow-hidden ring-2 ${member.ringColor} shadow-lg shrink-0`}>
                      <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-display text-sm font-bold text-foreground">{member.name}</p>
                        {member.matched && (
                          <span className="flex items-center gap-0.5 text-[10px] text-accent font-medium">
                            <Heart className="w-2.5 h-2.5 fill-accent" /> Matched
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{member.archetype}</p>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {member.vibes.map((vibe) => (
                          <span key={vibe} className="text-[10px] px-2 py-0.5 rounded-full bg-muted/60 text-muted-foreground">
                            {vibe}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 text-warning shrink-0">
                      <span className="text-xs font-bold">{member.streak}</span>
                      <span className="text-xs">🔥</span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Tribe Moments carousel */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="glass-panel p-4 rounded-[20px] mb-8"
            >
              <p className="text-[10px] text-accent font-bold tracking-widest uppercase mb-2">Tribe Moments</p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={momentIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-xl">{tribeMoments[momentIndex].icon}</span>
                  <p className="text-sm text-foreground/80">{tribeMoments[momentIndex].text}</p>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* CTA */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              onClick={onFinish}
              className="btn-premium w-full py-4 rounded-2xl bg-gradient-primary font-display font-bold text-primary-foreground text-base tracking-tight shadow-[0_8px_32px_-8px_hsl(var(--primary)/0.5)] active:scale-[0.97]"
            >
              Let's Go 🚀
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Preview Modal */}
      <TribeProfileModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </motion.div>
  );
};

export default IdentityRevealStep;

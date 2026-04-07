import { motion } from "framer-motion";
import { ChevronRight, Sparkles, Users, Zap } from "lucide-react";
import { useEffect, useMemo } from "react";

interface TribeRevealStepProps {
  onFinish: () => void;
  onSkip: () => void;
  selections: Record<string, any>;
}

const timeLabels: Record<string, string> = {
  early: "Early Bird", morning: "Morning", midday: "Midday", evening: "Evening", late: "Night Owl",
};
const focusLabels: Record<string, string> = {
  "trim-down": "Fat Burner", "lean-muscle": "Muscle Builder", balanced: "Balance Seeker",
  sport: "Athlete", recover: "Recovery Warrior", stress: "Stress Buster",
};
const driveLabels: Record<string, string> = {
  competition: "Competitor", teamwork: "Team Player", "solo-focus": "Lone Wolf", energy: "Energy Absorber",
};

const TribeRevealStep = ({ onFinish, onSkip, selections }: TribeRevealStepProps) => {
  const identity = useMemo(() => {
    const time = timeLabels[selections.trainingTime] || "Morning";
    const focus = focusLabels[selections.focus] || "Fitness Enthusiast";
    const drive = driveLabels[selections.drive] || "Go-Getter";
    return { time, focus, drive, full: `${time} ${focus}` };
  }, [selections]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="px-6 flex flex-col items-center text-center relative"
    >
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-primary/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Badge */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
        className="w-28 h-28 rounded-[2rem] bg-gradient-primary flex items-center justify-center mb-8 relative"
      >
        <Users className="w-12 h-12 text-primary-foreground" />
        <div className="absolute inset-0 rounded-[2rem] bg-gradient-primary opacity-40 blur-3xl -z-10 animate-pulse-glow" />
        <div className="absolute -inset-1.5 rounded-[2.25rem] border border-primary/20 pointer-events-none" />
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: "spring" }}
          className="absolute -top-2 -right-2 w-8 h-8 rounded-xl bg-accent flex items-center justify-center shadow-lg"
        >
          <Sparkles className="w-4 h-4 text-accent-foreground" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="font-display text-3xl font-bold text-foreground mb-2 tracking-tight">Your Tribe Identity</h2>
        <p className="text-gradient-primary font-display text-xl font-bold mb-4">{identity.full}</p>
        <p className="text-sm text-muted-foreground max-w-[300px] mx-auto mb-8 leading-relaxed">
          We're matching you with people who share your schedule, goals, and interests. This tribe will help you stay on track and make every workout count.
        </p>
      </motion.div>

      {/* Traits */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="w-full max-w-xs space-y-2.5 mb-10"
      >
        {[
          { icon: <Zap className="w-4 h-4" />, label: `${identity.time} training schedule` },
          { icon: <Sparkles className="w-4 h-4" />, label: `${identity.focus} focus` },
          { icon: <Users className="w-4 h-4" />, label: `${identity.drive} vibe` },
        ].map((trait, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + i * 0.1 }}
            className="glass-panel px-4 py-3 flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary ring-1 ring-primary/15">
              {trait.icon}
            </div>
            <span className="text-sm text-foreground/80 font-medium">{trait.label}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="w-full max-w-xs space-y-3"
      >
        <button
          onClick={onFinish}
          className="btn-premium w-full py-4 rounded-2xl bg-gradient-primary font-display font-bold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.97] flex items-center justify-center gap-2 text-base tracking-tight shadow-[0_8px_32px_-8px_hsl(var(--primary)/0.5)]"
        >
          Join My Tribe <ChevronRight className="w-4 h-4" />
        </button>
        <button
          onClick={onSkip}
          className="w-full py-3 text-muted-foreground text-sm hover:text-foreground transition-colors"
        >
          Let me see the app first →
        </button>
      </motion.div>
    </motion.div>
  );
};

export default TribeRevealStep;

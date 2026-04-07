import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, Heart, Dumbbell, Flame } from "lucide-react";

interface TribeMember {
  name: string;
  initials: string;
  avatar: string;
  archetype: string;
  ringColor: string;
  vibes: string[];
  streak: number;
  matchPercent: number;
  sharedTiming?: string;
  commonInterests?: string[];
  trainingOverlap?: string;
  sessionsPerWeek?: number;
}

interface TribeProfileModalProps {
  member: TribeMember | null;
  onClose: () => void;
}

const TribeProfileModal = ({ member, onClose }: TribeProfileModalProps) => {
  if (!member) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-end justify-center"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 28, stiffness: 300 }}
          className="relative w-full max-w-md rounded-t-3xl p-6 pb-10 border-t border-glass-border/50"
          style={{ background: "linear-gradient(145deg, hsl(var(--card) / 0.9), hsl(var(--card) / 0.7))", backdropFilter: "blur(40px) saturate(1.6)" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-16 h-16 rounded-full overflow-hidden ring-2 ${member.ringColor} shadow-lg shrink-0`}>
              <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-foreground">{member.name}</h3>
              <p className="text-xs text-accent font-medium">{member.archetype}</p>
            </div>
          </div>

          {/* Match ring */}
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-20 h-20">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="hsl(var(--secondary))" strokeWidth="3" />
                <motion.circle
                  cx="18" cy="18" r="15.5" fill="none"
                  stroke="hsl(var(--accent))"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${member.matchPercent * 0.974} 100`}
                  initial={{ strokeDasharray: "0 100" }}
                  animate={{ strokeDasharray: `${member.matchPercent * 0.974} 100` }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-display text-lg font-bold text-foreground">
                {member.matchPercent}%
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-3">
            {member.sharedTiming && (
              <div className="glass-panel p-3 flex items-center gap-3">
                <Clock className="w-4 h-4 text-warning shrink-0" />
                <span className="text-sm text-foreground/80">{member.sharedTiming}</span>
              </div>
            )}

            {member.commonInterests && member.commonInterests.length > 0 && (
              <div className="glass-panel p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-xs text-muted-foreground font-medium">Common interests</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {member.commonInterests.map((interest) => (
                    <span key={interest} className="text-xs px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {member.trainingOverlap && (
              <div className="glass-panel p-3 flex items-center gap-3">
                <Dumbbell className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm text-foreground/80">{member.trainingOverlap}</span>
              </div>
            )}

            <div className="glass-panel p-3 flex items-center gap-3">
              <Flame className="w-4 h-4 text-warning shrink-0" />
              <span className="text-sm text-foreground/80">
                {member.streak}-day streak · {member.sessionsPerWeek || 4}× per week
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TribeProfileModal;

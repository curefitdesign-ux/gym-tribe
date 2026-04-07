import { motion } from "framer-motion";
import { Trophy, MessageCircle, Heart, ChevronRight } from "lucide-react";

interface SquadPreviewProps {
  onFinish: () => void;
}

const squadMembers = [
  { name: "Priya K.", initials: "PK", color: "bg-gradient-primary", role: "Anchor", streak: 12 },
  { name: "Arjun M.", initials: "AM", color: "bg-gradient-accent", role: null, streak: 7 },
  { name: "Sneha R.", initials: "SR", color: "bg-secondary", role: null, streak: 4 },
  { name: "Vikram D.", initials: "VD", color: "bg-secondary", role: null, streak: 9 },
];

const feedItems = [
  { user: "Priya K.", initials: "PK", action: "checked in", detail: "Morning HIIT Session", time: "2h ago", reactions: 3 },
  { user: "Arjun M.", initials: "AM", action: "completed", detail: "3-day streak 🔥", time: "5h ago", reactions: 5 },
];

const SquadPreview = ({ onFinish }: SquadPreviewProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="px-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="inline-flex items-center px-3 py-1.5 rounded-full bg-primary/15 border border-primary/20 mb-4"
      >
        <span className="text-xs text-primary font-medium">Morning Consistency Squad</span>
      </motion.div>

      <h2 className="font-display text-3xl font-bold text-foreground mb-1.5 tracking-tight">Your Squad is Ready</h2>
      <p className="text-[15px] text-muted-foreground mb-8">Here's a preview of your gym tribe</p>

      {/* Members */}
      <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
        {squadMembers.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 300 }}
            className="flex flex-col items-center gap-2 min-w-[72px]"
          >
            <div className={`w-14 h-14 rounded-2xl ${member.color} flex items-center justify-center shadow-lg`}>
              <span className="font-display font-bold text-sm text-primary-foreground">{member.initials}</span>
            </div>
            <span className="text-xs text-secondary-foreground truncate max-w-[72px]">{member.name}</span>
            {member.role && (
              <span className="text-[10px] text-accent font-medium">⭐ {member.role}</span>
            )}
          </motion.div>
        ))}
      </div>

      {/* Feed Preview */}
      <div className="space-y-3 mb-6">
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Recent Activity</p>
        {feedItems.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.15 }}
            className="glass-panel p-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                <span className="font-display text-xs font-bold text-foreground">{item.initials}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">{item.user}</span>{" "}
                  <span className="text-muted-foreground">{item.action}</span>
                </p>
                <p className="text-xs text-accent mt-1 font-medium">{item.detail}</p>
                <div className="flex items-center gap-4 mt-2.5">
                  <button className="flex items-center gap-1 text-muted-foreground hover:text-accent transition-colors">
                    <Heart className="w-3.5 h-3.5" />
                    <span className="text-xs">{item.reactions}</span>
                  </button>
                  <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
                    <MessageCircle className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] text-text-dim ml-auto">{item.time}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Weekly Challenge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-panel p-4 mb-8"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-lg bg-warning/15 flex items-center justify-center">
            <Trophy className="w-4 h-4 text-warning" />
          </div>
          <span className="font-display font-semibold text-sm text-foreground">Weekly Challenge</span>
        </div>
        <p className="text-xs text-muted-foreground mb-3">Complete 3 workouts this week as a squad</p>
        <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-accent rounded-full"
            initial={{ width: 0 }}
            animate={{ width: "33%" }}
            transition={{ delay: 0.9, duration: 0.8 }}
          />
        </div>
        <p className="text-[10px] text-text-dim mt-2">1 of 3 completed</p>
      </motion.div>

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        onClick={onFinish}
        className="btn-premium w-full py-4 rounded-2xl bg-gradient-primary font-display font-bold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.97] flex items-center justify-center gap-2 text-base tracking-tight shadow-[0_8px_32px_-8px_hsl(var(--primary)/0.5)]"
      >
        Enter Your Squad <ChevronRight className="w-4 h-4" />
      </motion.button>
    </motion.div>
  );
};

export default SquadPreview;

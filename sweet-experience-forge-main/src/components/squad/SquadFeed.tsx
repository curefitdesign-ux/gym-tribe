import { motion } from "framer-motion";
import { Heart, MessageCircle, Trophy, Plus, Home, Search, BarChart3, User, Flame } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const feedData = [
  { user: "Priya K.", initials: "PK", action: "checked in", detail: "Morning HIIT – 45 min 🔥", time: "2h ago", reactions: 3, isAnchor: true },
  { user: "Arjun M.", initials: "AM", action: "hit a milestone", detail: "7-day streak! 💪", time: "5h ago", reactions: 8, isAnchor: false },
  { user: "You", initials: "YO", action: "joined the squad", detail: "Welcome to Morning Consistency!", time: "just now", reactions: 2, isAnchor: false },
  { user: "Sneha R.", initials: "SR", action: "completed", detail: "Yoga Flow – 30 min 🧘", time: "1d ago", reactions: 4, isAnchor: false },
];

const SquadFeed = () => {
  const [liked, setLiked] = useState<Set<number>>(new Set());

  const toggleLike = (idx: number) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col relative">
      {/* Dual ambient glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-primary/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-48 right-0 w-48 h-48 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="px-6 pt-14 pb-4 relative z-10">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground tracking-tight">Your Squad</h1>
            <p className="text-xs text-accent font-medium mt-0.5 tracking-wide">Morning Consistency · 4 members</p>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-warning/15 flex items-center justify-center">
              <Flame className="w-4 h-4 text-warning" />
            </div>
            <span className="text-sm text-foreground font-semibold">1 🔥</span>
          </div>
        </div>

        {/* Weekly Challenge Banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-4"
        >
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-warning/15 flex items-center justify-center">
                <Trophy className="w-3.5 h-3.5 text-warning" />
              </div>
              <span className="font-display text-sm font-semibold text-foreground">Week Challenge</span>
            </div>
            <span className="text-[10px] text-text-dim">3 days left</span>
          </div>
          <p className="text-xs text-muted-foreground mb-3">Complete 3 workouts as a squad</p>
          <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-gradient-accent rounded-full w-1/3" />
          </div>
        </motion.div>
      </div>

      {/* Feed */}
      <div className="flex-1 px-6 space-y-3 pb-8 relative z-10">
        {feedData.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-panel p-4"
          >
            <div className="flex items-start gap-3">
              <Link to="/profile" className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                item.isAnchor ? "bg-gradient-primary shadow-lg shadow-primary/20" : "bg-secondary"
              }`}>
                <span className="font-display text-xs font-bold text-primary-foreground">{item.initials}</span>
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm text-foreground">
                    <span className="font-semibold">{item.user}</span>{" "}
                    <span className="text-muted-foreground">{item.action}</span>
                  </p>
                  {item.isAnchor && (
                    <span className="text-[10px] text-accent bg-accent/10 px-2 py-0.5 rounded-full font-medium">⭐ Anchor</span>
                  )}
                </div>
                <p className="text-xs text-accent mt-1 font-medium">{item.detail}</p>
                <div className="flex items-center gap-4 mt-2.5">
                  <button
                    onClick={() => toggleLike(i)}
                    className={`flex items-center gap-1.5 transition-colors ${
                      liked.has(i) ? "text-destructive" : "text-muted-foreground hover:text-destructive"
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${liked.has(i) ? "fill-current" : ""}`} />
                    <span className="text-xs">{item.reactions + (liked.has(i) ? 1 : 0)}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
                    <MessageCircle className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] text-text-dim ml-auto">{item.time}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* FAB */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-[0_8px_32px_-6px_hsl(var(--primary)/0.5)] z-20"
      >
        <Plus className="w-6 h-6 text-primary-foreground" />
      </motion.button>
    </div>
  );
};

export default SquadFeed;

import { motion } from "framer-motion";
import tribeProfiles from "@/assets/tribe-profiles.png";

interface CuriosityHookStepProps {
  onContinue: () => void;
}

const CuriosityHookStep = ({ onContinue }: CuriosityHookStepProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 flex flex-col items-center justify-center px-8"
    >
      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-60 h-60 bg-accent/8 rounded-full blur-[120px] pointer-events-none" />

      {/* Profile image - positioned to show both profiles fully */}
      <motion.div
        className="w-full max-w-[280px] pointer-events-none mb-4"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <img src={tribeProfiles} alt="" className="w-full h-auto" />
      </motion.div>

      {/* Text content */}
      <div className="relative z-10 text-center max-w-sm">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="font-display text-[2.5rem] font-bold leading-[1.1] tracking-tight text-foreground mb-5"
        >
          Everyone has a{" "}
          <span className="text-gradient-primary">gym tribe.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.35 }}
          className="space-y-1 mb-8"
        >
          <p className="text-muted-foreground text-base leading-relaxed">
            Someone who trains like you.
          </p>
          <p className="text-muted-foreground text-base leading-relaxed">
            Thinks like you.
          </p>
          <p className="text-muted-foreground text-base leading-relaxed">
            Shows up like you.
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.35 }}
          onClick={onContinue}
          className="btn-premium w-full py-4 rounded-2xl glass-panel border-primary/40 font-display font-bold text-foreground text-lg tracking-tight transition-all hover:border-primary/60 active:scale-[0.97] shadow-[0_8px_40px_-8px_hsl(var(--primary)/0.3)]"
        >
          <span className="text-gradient-primary">Find My Tribe</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default CuriosityHookStep;

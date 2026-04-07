import { motion } from "framer-motion";
import openingScreen from "@/assets/opening-screen.png";

interface WelcomeStepProps {
  onContinue: () => void;
  onSkip: () => void;
}

const WelcomeStep = ({ onContinue, onSkip }: WelcomeStepProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 flex flex-col justify-end items-center overflow-hidden"
    >
      {/* Background image with Ken Burns drift */}
      <motion.img
        src={openingScreen}
        alt=""
        initial={{ scale: 1 }}
        animate={{ scale: 1.08 }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Bottom gradient for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col items-center px-6 pb-12">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          className="font-display text-[3.2rem] font-extrabold leading-[1.05] tracking-tight text-center mb-4"
        >
          <span className="text-white drop-shadow-lg">Find</span>
          <br />
          <span className="text-white drop-shadow-lg">Your</span>
          <br />
          <span className="text-white drop-shadow-lg">Gym</span>
          <br />
          <span className="text-gradient-primary drop-shadow-lg">Tribe</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5, ease: "easeOut" }}
          className="text-white/70 text-base text-center mb-10 leading-relaxed"
        >
          People who show up like you.
          <br />
          Let's find them.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-sm space-y-3"
        >
          <button
            onClick={onContinue}
            className="w-full py-4 rounded-2xl bg-white font-display font-bold text-black text-lg tracking-wide uppercase transition-all hover:brightness-95 active:scale-[0.97] shadow-[0_8px_32px_-8px_rgba(255,255,255,0.4)]"
          >
            Start
          </button>
          <button
            onClick={onSkip}
            className="w-full py-3 text-white/60 text-sm hover:text-white/90 transition-colors"
          >
            I'll Do This Later →
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default WelcomeStep;

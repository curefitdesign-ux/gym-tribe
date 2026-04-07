import { motion } from "framer-motion";
import SelectionCard from "./SelectionCard";
import { Dumbbell, Zap, Wind, Swords } from "lucide-react";

interface WorkoutStyleStepProps {
  selected: string | null;
  onSelect: (style: string) => void;
}

const styles = [
  { id: "strength", icon: <Dumbbell className="w-5 h-5 text-foreground" />, label: "Strength Training", description: "Weights & resistance" },
  { id: "hiit", icon: <Zap className="w-5 h-5 text-foreground" />, label: "HIIT / Cardio", description: "High intensity bursts" },
  { id: "yoga", icon: <Wind className="w-5 h-5 text-foreground" />, label: "Yoga / Mobility", description: "Flexibility & recovery" },
  { id: "martial", icon: <Swords className="w-5 h-5 text-foreground" />, label: "Combat / MMA", description: "Boxing, kickboxing, martial arts" },
];

const WorkoutStyleStep = ({ selected, onSelect }: WorkoutStyleStepProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="px-6"
    >
      <h2 className="font-display text-3xl font-extrabold text-foreground mb-1 tracking-tight">Your workout style?</h2>
      <p className="text-sm text-muted-foreground mb-8">Pick what gets you moving</p>

      <div className="space-y-3">
        {styles.map((style, i) => (
          <motion.div
            key={style.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <SelectionCard
              icon={style.icon}
              label={style.label}
              description={style.description}
              selected={selected === style.id}
              onClick={() => onSelect(style.id)}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default WorkoutStyleStep;

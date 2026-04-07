import { motion } from "framer-motion";
import SelectionCard from "./SelectionCard";
import { Flame, Dumbbell, Target, Heart } from "lucide-react";

interface GoalStepProps {
  selected: string | null;
  onSelect: (goal: string) => void;
}

const goals = [
  { id: "lose-weight", icon: <Flame className="w-5 h-5 text-foreground" />, label: "Lose Weight", description: "Burn fat & get lean" },
  { id: "build-muscle", icon: <Dumbbell className="w-5 h-5 text-foreground" />, label: "Build Muscle", description: "Gain strength & size" },
  { id: "consistency", icon: <Target className="w-5 h-5 text-foreground" />, label: "Stay Consistent", description: "Build a regular habit" },
  { id: "wellness", icon: <Heart className="w-5 h-5 text-foreground" />, label: "General Wellness", description: "Feel better overall" },
];

const GoalStep = ({ selected, onSelect }: GoalStepProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="px-6"
    >
      <h2 className="font-display text-3xl font-bold text-foreground mb-1.5 tracking-tight">What's your goal?</h2>
      <p className="text-[15px] text-muted-foreground mb-8">Pick the one that resonates most</p>

      <div className="space-y-3">
        {goals.map((goal, i) => (
          <motion.div
            key={goal.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <SelectionCard
              icon={goal.icon}
              label={goal.label}
              description={goal.description}
              selected={selected === goal.id}
              onClick={() => onSelect(goal.id)}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default GoalStep;

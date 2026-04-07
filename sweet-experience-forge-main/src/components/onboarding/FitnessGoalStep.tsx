import { useState } from "react";
import { Flame, Dumbbell, Heart, Trophy, Target, Brain } from "lucide-react";
import SelectionCard from "./SelectionCard";
import StepShell from "./StepShell";

interface FitnessGoalStepProps {
  onNext: (data: { fitnessGoal: string }) => void;
}

const goalOptions = [
  { id: "lose-weight", icon: <Flame className="w-5 h-5 text-foreground" />, label: "Lose weight" },
  { id: "build-muscle", icon: <Dumbbell className="w-5 h-5 text-foreground" />, label: "Build muscle" },
  { id: "stay-fit", icon: <Heart className="w-5 h-5 text-foreground" />, label: "Stay fit" },
  { id: "performance", icon: <Trophy className="w-5 h-5 text-foreground" />, label: "Train for performance" },
  { id: "recover", icon: <Target className="w-5 h-5 text-foreground" />, label: "Recover / rehab" },
  { id: "stress", icon: <Brain className="w-5 h-5 text-foreground" />, label: "Reduce stress" },
];

const FitnessGoalStep = ({ onNext }: FitnessGoalStepProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <StepShell
      title="What brings you to the gym?"
      encouragement="Let's find your tribe 🪞"
      onNext={() => selected && onNext({ fitnessGoal: selected })}
      nextDisabled={!selected}
      nextLabel="Next →"
    >
      <p className="text-xs text-muted-foreground mb-5 -mt-2">
        This helps us match people who train with the same intention.
      </p>
      <div className="space-y-2.5">
        {goalOptions.map((opt) => (
          <SelectionCard
            key={opt.id}
            icon={opt.icon}
            label={opt.label}
            selected={selected === opt.id}
            onClick={() => setSelected(opt.id)}
          />
        ))}
      </div>
    </StepShell>
  );
};

export default FitnessGoalStep;

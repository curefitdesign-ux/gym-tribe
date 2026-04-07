import { useState } from "react";
import { Flame, Dumbbell, Heart, Trophy, Target, Brain } from "lucide-react";
import SelectionCard from "./SelectionCard";
import SubQuestion from "./SubQuestion";
import StepShell from "./StepShell";

interface FitnessFocusStepProps {
  onNext: (data: { focus: string; nearTermWin: string }) => void;
}

const focusOptions = [
  { id: "trim-down", icon: <Flame className="w-5 h-5 text-foreground" />, label: "Trim down & get fit" },
  { id: "lean-muscle", icon: <Dumbbell className="w-5 h-5 text-foreground" />, label: "Build lean muscle" },
  { id: "balanced", icon: <Heart className="w-5 h-5 text-foreground" />, label: "Stay active & balanced" },
  { id: "sport", icon: <Trophy className="w-5 h-5 text-foreground" />, label: "Train for a sport" },
  { id: "recover", icon: <Target className="w-5 h-5 text-foreground" />, label: "Recover & rebuild" },
  { id: "stress", icon: <Brain className="w-5 h-5 text-foreground" />, label: "Manage stress & mood" },
];

const winOptions = [
  { id: "maintain", icon: <Heart className="w-4 h-4 text-foreground" />, label: "Maintain my current level" },
  { id: "improve", icon: <Target className="w-4 h-4 text-foreground" />, label: "Get a bit better every week" },
  { id: "transform", icon: <Flame className="w-4 h-4 text-foreground" />, label: "Transform into a new me" },
  { id: "specific", icon: <Trophy className="w-4 h-4 text-foreground" />, label: "Achieve a specific goal" },
];

const FitnessFocusStep = ({ onNext }: FitnessFocusStepProps) => {
  const [focus, setFocus] = useState<string | null>(null);
  const [win, setWin] = useState<string | null>(null);

  const canContinue = focus && win;

  return (
    <StepShell
      title="Your Fitness Focus"
      subtitle="Let's understand what drives you"
      onNext={() => canContinue && onNext({ focus, nearTermWin: win })}
      nextDisabled={!canContinue}
      nextLabel="Nice! Keep going →"
    >
      <SubQuestion prompt="What's your main fitness focus?">
        <div className="space-y-2.5">
          {focusOptions.map((opt, i) => (
            <SelectionCard
              key={opt.id}
              icon={opt.icon}
              label={opt.label}
              selected={focus === opt.id}
              onClick={() => setFocus(opt.id)}
            />
          ))}
        </div>
      </SubQuestion>

      {focus && (
        <SubQuestion prompt="What would feel like a win in the next few months?" delay={0.15}>
          <div className="space-y-2.5">
            {winOptions.map((opt) => (
              <SelectionCard
                key={opt.id}
                icon={opt.icon}
                label={opt.label}
                selected={win === opt.id}
                onClick={() => setWin(opt.id)}
              />
            ))}
          </div>
        </SubQuestion>
      )}
    </StepShell>
  );
};

export default FitnessFocusStep;

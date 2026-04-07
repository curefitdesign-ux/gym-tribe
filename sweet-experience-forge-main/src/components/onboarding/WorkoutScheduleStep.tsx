import { useState } from "react";
import { Dumbbell, Zap, Shuffle, Users, Wind, Sun, Sunrise, Clock, Sunset, Moon } from "lucide-react";
import SelectionCard from "./SelectionCard";
import SubQuestion from "./SubQuestion";
import StepShell from "./StepShell";

interface WorkoutScheduleStepProps {
  onNext: (data: { sessionStyle: string; trainingTime: string }) => void;
}

const sessionStyles = [
  { id: "lifting", icon: <Dumbbell className="w-5 h-5 text-foreground" />, label: "Lifting & strength" },
  { id: "cardio", icon: <Zap className="w-5 h-5 text-foreground" />, label: "Cardio machines" },
  { id: "mix", icon: <Shuffle className="w-5 h-5 text-foreground" />, label: "Mix of cardio & strength" },
  { id: "classes", icon: <Users className="w-5 h-5 text-foreground" />, label: "Group classes" },
  { id: "recovery", icon: <Wind className="w-5 h-5 text-foreground" />, label: "Stretch & recovery" },
];

const timeSlots = [
  { id: "early", icon: <Sunrise className="w-5 h-5 text-foreground" />, label: "Early", description: "Before 7 AM" },
  { id: "morning", icon: <Sun className="w-5 h-5 text-foreground" />, label: "Morning", description: "7–10 AM" },
  { id: "midday", icon: <Clock className="w-5 h-5 text-foreground" />, label: "Midday", description: "10 AM–2 PM" },
  { id: "evening", icon: <Sunset className="w-5 h-5 text-foreground" />, label: "Evening", description: "5–9 PM" },
  { id: "late", icon: <Moon className="w-5 h-5 text-foreground" />, label: "Late", description: "After 9 PM" },
];

const WorkoutScheduleStep = ({ onNext }: WorkoutScheduleStepProps) => {
  const [style, setStyle] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);

  const canContinue = style && time;

  return (
    <StepShell
      title="Workout Style & Schedule"
      subtitle="We'll find people with the same rhythm"
      encouragement="Great choice! 💪"
      onNext={() => canContinue && onNext({ sessionStyle: style, trainingTime: time })}
      nextDisabled={!canContinue}
      nextLabel="You're almost there! →"
    >
      <SubQuestion prompt="Which best describes your gym sessions?">
        <div className="space-y-2.5">
          {sessionStyles.map((opt) => (
            <SelectionCard
              key={opt.id}
              icon={opt.icon}
              label={opt.label}
              selected={style === opt.id}
              onClick={() => setStyle(opt.id)}
            />
          ))}
        </div>
      </SubQuestion>

      {style && (
        <SubQuestion prompt="When do you prefer to train?" delay={0.15}>
          <div className="space-y-2.5">
            {timeSlots.map((opt) => (
              <SelectionCard
                key={opt.id}
                icon={opt.icon}
                label={opt.label}
                description={opt.description}
                selected={time === opt.id}
                onClick={() => setTime(opt.id)}
              />
            ))}
          </div>
        </SubQuestion>
      )}
    </StepShell>
  );
};

export default WorkoutScheduleStep;

import { useState } from "react";
import SelectionCard from "./SelectionCard";
import SubQuestion from "./SubQuestion";
import MultiSelectCard from "./MultiSelectCard";
import StepShell from "./StepShell";

interface MotivationLifestyleStepProps {
  onNext: (data: { motivation: string; lifestyleInterests: string[] }) => void;
}

const motivationOptions = [
  { id: "competing", icon: <span className="text-lg">🏁</span>, label: "I'm competing with someone" },
  { id: "together", icon: <span className="text-lg">🤝</span>, label: "We're pushing each other" },
  { id: "solo", icon: <span className="text-lg">🎧</span>, label: "I'm doing my own thing" },
  { id: "energy", icon: <span className="text-lg">⚡</span>, label: "The energy around me is great" },
];

const lifestyleOptions = [
  { id: "running", label: "Running" },
  { id: "food", label: "Food & nutrition" },
  { id: "yoga", label: "Yoga" },
  { id: "outdoor", label: "Outdoor activities" },
  { id: "sports", label: "Sports" },
  { id: "aesthetics", label: "Body aesthetics" },
  { id: "wellness", label: "Mental wellness" },
  { id: "performance", label: "Performance optimization" },
];

const MotivationLifestyleStep = ({ onNext }: MotivationLifestyleStepProps) => {
  const [motivation, setMotivation] = useState<string | null>(null);
  const [interests, setInterests] = useState<string[]>([]);

  const toggleInterest = (id: string) => {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const canContinue = motivation && interests.length > 0;

  return (
    <StepShell
      title="Your best workouts happen when…"
      encouragement="This helps with tribe chemistry 🧬"
      onNext={() => canContinue && onNext({ motivation, lifestyleInterests: interests })}
      nextDisabled={!canContinue}
      nextLabel="Next →"
    >
      <div className="space-y-2.5">
        {motivationOptions.map((opt) => (
          <SelectionCard
            key={opt.id}
            icon={opt.icon}
            label={opt.label}
            selected={motivation === opt.id}
            onClick={() => setMotivation(opt.id)}
          />
        ))}
      </div>

      {motivation && (
        <SubQuestion
          prompt="Outside the gym, what are you into?"
          hint="Pick up to 3"
          delay={0.15}
        >
          <div className="flex flex-wrap gap-2">
            {lifestyleOptions.map((opt) => (
              <MultiSelectCard
                key={opt.id}
                label={opt.label}
                selected={interests.includes(opt.id)}
                onClick={() => toggleInterest(opt.id)}
                compact
              />
            ))}
          </div>
        </SubQuestion>
      )}
    </StepShell>
  );
};

export default MotivationLifestyleStep;

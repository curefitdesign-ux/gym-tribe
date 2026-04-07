import { useState } from "react";
import SelectionCard from "./SelectionCard";
import SubQuestion from "./SubQuestion";
import StepShell from "./StepShell";

interface JourneyStyleStepProps {
  onNext: (data: { capability: string; sessionStyle: string }) => void;
}

const capabilityOptions = [
  { id: "starting", icon: <span className="text-xl">🌱</span>, label: "Just starting" },
  { id: "consistent", icon: <span className="text-xl">⚡</span>, label: "Getting consistent" },
  { id: "regular", icon: <span className="text-xl">💪</span>, label: "Training regularly" },
  { id: "experienced", icon: <span className="text-xl">🏆</span>, label: "Highly experienced" },
];

const sessionOptions = [
  { id: "strength", icon: <span className="text-lg">🏋️</span>, label: "Strength training" },
  { id: "cardio", icon: <span className="text-lg">🏃</span>, label: "Cardio focused" },
  { id: "functional", icon: <span className="text-lg">⚙️</span>, label: "Mixed functional" },
  { id: "structured", icon: <span className="text-lg">📋</span>, label: "Structured workouts" },
  { id: "recovery", icon: <span className="text-lg">🧘</span>, label: "Recovery / mobility" },
];

const JourneyStyleStep = ({ onNext }: JourneyStyleStepProps) => {
  const [capability, setCapability] = useState<string | null>(null);
  const [session, setSession] = useState<string | null>(null);

  const canContinue = capability && session;

  return (
    <StepShell
      title="Where are you in your fitness journey?"
      encouragement="Almost there ✨"
      onNext={() => canContinue && onNext({ capability, sessionStyle: session })}
      nextDisabled={!canContinue}
      nextLabel="Next →"
    >
      <div className="space-y-2.5">
        {capabilityOptions.map((opt) => (
          <SelectionCard
            key={opt.id}
            icon={opt.icon}
            label={opt.label}
            selected={capability === opt.id}
            onClick={() => setCapability(opt.id)}
          />
        ))}
      </div>

      {capability && (
        <SubQuestion
          prompt="What does your gym session look like?"
          hint="Pick the one that fits most days."
          delay={0.15}
        >
          <div className="space-y-2.5">
            {sessionOptions.map((opt) => (
              <SelectionCard
                key={opt.id}
                icon={opt.icon}
                label={opt.label}
                selected={session === opt.id}
                onClick={() => setSession(opt.id)}
              />
            ))}
          </div>
        </SubQuestion>
      )}
    </StepShell>
  );
};

export default JourneyStyleStep;

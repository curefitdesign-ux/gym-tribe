import { useState } from "react";
import SelectionCard from "./SelectionCard";
import SubQuestion from "./SubQuestion";
import StepShell from "./StepShell";

interface LifeContextStepProps {
  onNext: (data: { energyAnchor: string; language: string; cityTenure: string }) => void;
}

const anchorOptions = [
  { id: "food", icon: <span className="text-lg">🍳</span>, label: "Food & cooking" },
  { id: "music", icon: <span className="text-lg">🎵</span>, label: "Music" },
  { id: "travel", icon: <span className="text-lg">✈️</span>, label: "Travel" },
  { id: "reading", icon: <span className="text-lg">📚</span>, label: "Reading" },
  { id: "gaming", icon: <span className="text-lg">🎮</span>, label: "Gaming" },
  { id: "creative", icon: <span className="text-lg">🎨</span>, label: "Creative work" },
  { id: "spirituality", icon: <span className="text-lg">🧘</span>, label: "Spirituality" },
  { id: "sports-fan", icon: <span className="text-lg">📺</span>, label: "Sports fandom" },
];

const languageOptions = [
  { id: "english", icon: <span className="text-sm">🌐</span>, label: "English" },
  { id: "hindi", icon: <span className="text-sm">🇮🇳</span>, label: "Hindi" },
  { id: "kannada", icon: <span className="text-sm">🏛️</span>, label: "Kannada" },
  { id: "tamil", icon: <span className="text-sm">📜</span>, label: "Tamil" },
  { id: "telugu", icon: <span className="text-sm">🎭</span>, label: "Telugu" },
  { id: "multiple", icon: <span className="text-sm">🗣️</span>, label: "Multiple" },
];

const cityOptions = [
  { id: "new", icon: <span className="text-sm">🆕</span>, label: "New arrival" },
  { id: "1-4", icon: <span className="text-sm">🌱</span>, label: "1–4 years" },
  { id: "5+", icon: <span className="text-sm">🌳</span>, label: "5+ years" },
  { id: "born", icon: <span className="text-sm">🏠</span>, label: "Born here" },
];

const LifeContextStep = ({ onNext }: LifeContextStepProps) => {
  const [anchor, setAnchor] = useState<string | null>(null);
  const [language, setLanguage] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);

  const canContinue = anchor && language && city;

  return (
    <StepShell
      title="Outside work and gym, what matters most?"
      encouragement="Last one, the chemistry signal 🔮"
      onNext={() => canContinue && onNext({ energyAnchor: anchor, language, cityTenure: city })}
      nextDisabled={!canContinue}
      nextLabel="Find My Tribe →"
    >
      <div className="space-y-2.5">
        {anchorOptions.map((opt) => (
          <SelectionCard
            key={opt.id}
            icon={opt.icon}
            label={opt.label}
            selected={anchor === opt.id}
            onClick={() => setAnchor(opt.id)}
          />
        ))}
      </div>

      {anchor && (
        <SubQuestion
          prompt="Which language do you feel most comfortable in?"
          delay={0.15}
        >
          <div className="space-y-2">
            {languageOptions.map((opt) => (
              <SelectionCard
                key={opt.id}
                icon={opt.icon}
                label={opt.label}
                selected={language === opt.id}
                onClick={() => setLanguage(opt.id)}
              />
            ))}
          </div>
        </SubQuestion>
      )}

      {language && (
        <SubQuestion
          prompt="How long have you been in this city?"
          hint="This helps match migrants together."
          delay={0.15}
        >
          <div className="space-y-2">
            {cityOptions.map((opt) => (
              <SelectionCard
                key={opt.id}
                icon={opt.icon}
                label={opt.label}
                selected={city === opt.id}
                onClick={() => setCity(opt.id)}
              />
            ))}
          </div>
        </SubQuestion>
      )}
    </StepShell>
  );
};

export default LifeContextStep;

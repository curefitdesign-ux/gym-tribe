import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Share2 } from "lucide-react";
import ProfileIdentityTab from "@/components/profile/ProfileIdentityTab";
import ProfileProgressTab from "@/components/profile/ProfileProgressTab";
import ProfileTribeTab from "@/components/profile/ProfileTribeTab";

const tabs = ["Identity", "Progress", "Tribe"] as const;
type Tab = (typeof tabs)[number];

/* ── Skeleton loader ── */
const TabSkeleton = () => (
  <div className="px-5 pt-6 pb-6 space-y-5 animate-pulse">
    <div className="h-52 w-full rounded-2xl shimmer-line" />
    <div className="space-y-3 pt-4">
      <div className="h-4 w-32 rounded-full shimmer-line" />
      <div className="h-6 w-48 rounded-full shimmer-line" />
      <div className="h-3 w-40 rounded-full shimmer-line" />
    </div>
    <div className="grid grid-cols-3 gap-2.5 pt-2">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-24 rounded-2xl shimmer-line" />
      ))}
    </div>
    <div className="space-y-2 pt-2">
      <div className="h-3 w-24 rounded-full shimmer-line" />
      <div className="flex gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-8 w-20 rounded-full shimmer-line" />
        ))}
      </div>
    </div>
  </div>
);

const Profile = () => {
  const [activeTab, setActiveTab] = useState<Tab>("Identity");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleTabChange = (tab: Tab) => {
    if (tab === activeTab) return;
    setLoading(true);
    setActiveTab(tab);
  };

  useEffect(() => {
    if (loading) {
      const timer = setTimeout(() => setLoading(false), 500);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-surface pointer-events-none" />

      {/* Header */}
      <div className="px-4 pt-14 pb-2 flex justify-between items-center relative z-10">
        <button
          onClick={() => navigate("/tribe")}
          className="flex items-center gap-0.5 text-muted-foreground hover:text-foreground transition-colors active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm font-body font-medium">Back</span>
        </button>
        <span className="text-text-dim text-[10px] tracking-[2.5px] font-body font-bold uppercase">
          Profile
        </span>
        <button className="flex items-center gap-1 text-primary text-sm font-body font-semibold hover:text-primary/80 transition-colors active:scale-95">
          <Share2 className="w-3.5 h-3.5" />
          Share
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden relative z-10 scrollbar-hide">
        {loading ? (
          <TabSkeleton />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {activeTab === "Identity" && <ProfileIdentityTab />}
              {activeTab === "Progress" && <ProfileProgressTab />}
              {activeTab === "Tribe" && <ProfileTribeTab />}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Bottom tab bar */}
      <div className="px-5 pb-8 pt-3 flex gap-1.5 border-t border-border/50 bg-background relative z-10">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabChange(tab)}
            className={`flex-1 py-2.5 rounded-[10px] font-body font-bold text-xs tracking-wide transition-all duration-150 border ${
              activeTab === tab
                ? "bg-primary border-primary text-primary-foreground"
                : "bg-card border-border text-muted-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Profile;

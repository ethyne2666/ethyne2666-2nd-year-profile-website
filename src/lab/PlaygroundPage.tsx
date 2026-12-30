import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { KeyRound, Network } from "lucide-react";
import JwtPlayground from "./jwt/JwtPlayground";
import SystemDesignSection from "./systemdesign/SystemDesignSection";
import "./systemdesign/deep.css";
import { EthyneHeader, EthyneFooter } from "../learning/EthyneChrome";
import { useTheme } from "../learning/useTheme";
import { LearningHero } from "../learning/TopicArtwork";

const TABS = [
  { id: "design", label: "System Design", icon: Network },
  { id: "jwt", label: "JWT Auth", icon: KeyRound },
] as const;

type TabId = (typeof TABS)[number]["id"];

const PlaygroundPage = () => {
  useTheme();
  const [params, setParams] = useSearchParams();

  // opening a shared link like /playground?design=url-shortener lands straight on the System Design tab
  const [tab, setTab] = useState<TabId>("design");

  const changeTab = (id: TabId) => {
    // leaving System Design: drop the open design from the URL so it doesn't reappear later
    if (id === "jwt" && params.get("design")) setParams({});
    setTab(id);
  };

  return (
    <><link rel="stylesheet" href="/ethyne-visual.css" /><EthyneHeader active="playground" />
    <main className="playground-shell">
      <div className="playground-frame">
        <LearningHero topic="library" label="Ethyne engineering lab" title="Developer Playground"
          description="Explore architecture decisions, worked capacity estimates and domain models through practical case studies.">
          <div className="ethyne-actions"><a className="ethyne-action" href="/system-design">System design library →</a>
            <a className="ethyne-text-link" href="/blog">Read the blog →</a></div>
        </LearningHero>

        <div className="playground-tabs">
          <div role="tablist" className="playground-tab-list">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                onClick={() => changeTab(id)}
                className="playground-tab"
              >
                <Icon size={14} /> {label}
              </button>
            ))}
          </div>
        </div>

        {tab === "jwt" ? <JwtPlayground /> : <SystemDesignSection />}
      </div>
    </main><EthyneFooter /></>
  );
};

export default PlaygroundPage;

import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, KeyRound, Network } from "lucide-react";
import JwtPlayground from "./jwt/JwtPlayground";
import SystemDesignSection from "./systemdesign/SystemDesignSection";
import "./systemdesign/deep.css";

const TABS = [
  { id: "jwt", label: "JWT Auth", icon: KeyRound },
  { id: "design", label: "System Design", icon: Network },
] as const;

type TabId = (typeof TABS)[number]["id"];

const PlaygroundPage = () => {
  const [params, setParams] = useSearchParams();

  // opening a shared link like /playground?design=url-shortener lands straight on the System Design tab
  const [tab, setTab] = useState<TabId>("design");

  const changeTab = (id: TabId) => {
    // leaving System Design: drop the open design from the URL so it doesn't reappear later
    if (id === "jwt" && params.get("design")) setParams({});
    setTab(id);
  };

  return (
    <main className="playground-shell">
      <div className="playground-frame">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-neutral-600 transition hover:text-neutral-950"
        >
          <ArrowLeft size={14} /> back to portfolio
        </Link>

        <header className="playground-intro">
          <p className="study-kicker">Engineering notebook</p>
          <h1>Developer Playground</h1>
          <p>Explore architecture decisions, worked capacity estimates and domain models through practical case studies.</p>
        </header>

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
    </main>
  );
};

export default PlaygroundPage;

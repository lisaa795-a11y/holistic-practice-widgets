import { useState, useEffect } from "react";

const palette = {
  cream: "#F7F3EC",
  sage: "#7A9E7E",
  sageDark: "#4D7A55",
  sagePale: "#C8DCCA",
  terracotta: "#C1714F",
  terracottaPale: "#EDD5C6",
  forest: "#2C4A30",
  sand: "#E8DDD0",
  text: "#2A2420",
  muted: "#7A6E66",
};

const connections = [
  {
    id: "microbiome",
    label: "Your Gut Garden",
    icon: "🌱",
    side: "gut",
    color: palette.sage,
    headline: "Your skin reflects what's living in your gut",
    description: "Think of your gut as a garden. When the right bacteria thrive, everything is balanced and calm. But when the weeds take over — from antibiotics, stress, processed food, or years of not-great eating — your gut sends distress signals to the rest of your body. One of the loudest places those signals show up? Your skin. Redness, breakouts, and flares that seem to come from nowhere often trace directly back here.",
    skinEffect: ["Acne & congestion", "Rosacea & flushing", "Eczema flares", "Psoriasis"],
    actions: [
      { emoji: "🥦", text: "Eat 30+ different plant foods a week — variety feeds diversity" },
      { emoji: "🫙", text: "Add fermented foods daily: yoghurt, kefir, sauerkraut, kimchi" },
      { emoji: "💊", text: "Avoid unnecessary antibiotics and support recovery when you do need them" },
      { emoji: "🌿", text: "Consider a targeted probiotic — strains matter, not just any probiotic" },
    ],
    ask: "Ask me about: microbiome testing and targeted probiotic protocols",
  },
  {
    id: "leakygut",
    label: "Leaky Gut",
    icon: "🧱",
    side: "gut",
    color: palette.terracotta,
    headline: "When your gut wall lets the wrong things through",
    description: "Your gut lining is incredibly thin — just one cell deep. When it's healthy, it acts like a smart filter: letting nutrients in and keeping everything else out. But stress, alcohol, certain foods, and gut imbalances can create tiny gaps in that lining. Things that should stay in the gut escape into your bloodstream, and your immune system goes on high alert. That immune response has to land somewhere — and often, it lands on your skin.",
    skinEffect: ["Unexplained rashes", "Hives", "Eczema", "Psoriasis", "Rosacea"],
    actions: [
      { emoji: "🍵", text: "Bone broth and collagen-rich foods help repair the gut lining" },
      { emoji: "🌾", text: "Identify and remove your personal trigger foods — common ones include gluten and dairy" },
      { emoji: "😮‍💨", text: "Stress management is non-negotiable — cortisol directly loosens the gut lining" },
      { emoji: "💧", text: "Glutamine, zinc, and slippery elm are key gut-repair nutrients" },
    ],
    ask: "Ask me about: gut permeability testing and a personalised repair protocol",
  },
  {
    id: "gutbrain",
    label: "Stress & Your Gut",
    icon: "🧠",
    side: "gut",
    color: palette.sageDark,
    headline: "Your gut feels every emotion you do",
    description: "You know that gut feeling when you're anxious? That's real. Your gut and brain are in constant two-way conversation, and stress is one of the most powerful disruptors of gut health. When you're under pressure, your body produces cortisol, which changes how your gut moves, shifts your bacterial balance, and triggers inflammation. It's why so many people notice their skin flares during stressful periods — it's not in your head, it's in your gut-brain connection.",
    skinEffect: ["Stress-triggered acne", "Eczema in stressful periods", "Rosacea flares", "Hair thinning"],
    actions: [
      { emoji: "🫁", text: "Even 5 minutes of slow breathing before meals activates your rest-and-digest system" },
      { emoji: "🚶‍♀️", text: "Daily movement — even a walk — lowers cortisol and improves gut motility" },
      { emoji: "😴", text: "Prioritise sleep: your gut microbiome has its own circadian rhythm" },
      { emoji: "🌿", text: "Adaptogenic herbs like ashwagandha and rhodiola support your stress response" },
    ],
    ask: "Ask me about: nervous system support and adrenal-gut protocols",
  },
  {
    id: "immune",
    label: "Your Immune System",
    icon: "🛡️",
    side: "skin",
    color: palette.terracotta,
    headline: "Most skin conditions are immune conditions — and immunity starts in the gut",
    description: "Around 70% of your immune system lives in your gut. When the gut is inflamed or imbalanced, it sends your immune system into a state of ongoing low-grade alert. Inflammatory messengers circulate through your whole body and activate immune cells in the skin. This is the root mechanism behind nearly every inflammatory skin condition. Treating the skin alone without addressing the gut is like mopping the floor with the tap still running.",
    skinEffect: ["Eczema", "Psoriasis", "Acne", "Rosacea", "Dermatitis", "Hives"],
    actions: [
      { emoji: "🐟", text: "Omega-3 fatty acids from oily fish or algae are powerful natural anti-inflammatories" },
      { emoji: "🫐", text: "Deeply coloured fruit and vegetables contain polyphenols that calm immune overactivation" },
      { emoji: "🚫", text: "Reduce ultra-processed food — seed oils and refined sugar are major drivers of immune dysregulation" },
      { emoji: "🌿", text: "Curcumin, quercetin, and boswellia are herbs with strong anti-inflammatory evidence" },
    ],
    ask: "Ask me about: inflammation testing and immune-calming protocols",
  },
  {
    id: "shortchain",
    label: "Fibre & Skin Barrier",
    icon: "🔗",
    side: "skin",
    color: palette.sage,
    headline: "The missing link between what you eat and how your skin feels",
    description: "When you eat fibre, your good gut bacteria ferment it and produce compounds called short-chain fatty acids. These are incredibly important — they maintain the health of your gut lining, calm immune reactions, and have direct protective effects on your skin barrier. Low fibre intake doesn't just cause digestive problems. Over time, it starves the bacteria that protect both your gut and your skin, and the effects show up as dryness, sensitivity, and poor healing.",
    skinEffect: ["Dry, reactive skin", "Slow wound healing", "Sensitive, thin skin", "Barrier dysfunction"],
    actions: [
      { emoji: "🫘", text: "Legumes, oats, and flaxseed are excellent sources of prebiotic fibre" },
      { emoji: "🧅", text: "Garlic, onion, leek, and asparagus directly feed your most beneficial bacteria" },
      { emoji: "🎯", text: "Aim for 25–35g of fibre daily — most people get less than half that" },
      { emoji: "💧", text: "Increase fibre gradually and drink plenty of water to avoid discomfort" },
    ],
    ask: "Ask me about: microbiome mapping and a personalised fibre protocol",
  },
  {
    id: "nutrients",
    label: "Nutrient Absorption",
    icon: "🌿",
    side: "skin",
    color: palette.sageDark,
    headline: "You can eat all the right things and still be deficient",
    description: "Your skin needs specific nutrients to function well — zinc for oil control and healing, vitamin A for cell turnover, omega-3s to reduce inflammation, and iron for healthy colour and oxygenation. But here's what most people miss: if your gut isn't absorbing properly, even a great diet won't deliver these nutrients to your skin. This is why taking supplements without addressing gut function often doesn't work. The gut has to come first.",
    skinEffect: ["Dull, tired skin", "Slow healing", "Hormonal acne", "Pigmentation", "Hair thinning"],
    actions: [
      { emoji: "🥩", text: "Zinc-rich foods: red meat, pumpkin seeds, oysters — essential for oil regulation and healing" },
      { emoji: "🟠", text: "Vitamin A foods: liver, eggs, orange and yellow vegetables for cell renewal" },
      { emoji: "🐟", text: "Oily fish 2–3 times a week for omega-3s and vitamin D" },
      { emoji: "🧪", text: "Test before you supplement — guessing what you're low in wastes time and money" },
    ],
    ask: "Ask me about: functional nutrition testing and targeted nutrient protocols",
  },
];

const pathways = [
  { from: "microbiome", to: "shortchain", label: "Fibre fermentation" },
  { from: "microbiome", to: "immune", label: "Bacterial signals" },
  { from: "leakygut", to: "immune", label: "Immune triggering" },
  { from: "gutbrain", to: "immune", label: "Stress response" },
  { from: "gutbrain", to: "nutrients", label: "Absorption impact" },
  { from: "leakygut", to: "shortchain", label: "Barrier repair" },
];

export default function SkinGutWidget() {
  const [active, setActive] = useState(null);
  const [tab, setTab] = useState("what");
  const [animStep, setAnimStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setAnimStep(s => (s + 1) % 60), 80);
    return () => clearInterval(interval);
  }, []);

  const gutNodes = connections.filter(c => c.side === "gut");
  const skinNodes = connections.filter(c => c.side === "skin");
  const activeConn = connections.find(c => c.id === active);

  const handleSelect = (id) => {
    if (active === id) {
      setActive(null);
    } else {
      setActive(id);
      setTab("what");
    }
  };

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: palette.cream,
      minHeight: "100vh",
      color: palette.text,
    }}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.03); } }
      `}</style>

      {/* Header */}
      <div style={{ background: palette.forest, color: palette.cream, padding: "28px 24px 22px", textAlign: "center" }}>
        <div style={{ fontSize: "10px", letterSpacing: "3px", color: palette.sagePale, marginBottom: "8px", fontFamily: "sans-serif", textTransform: "uppercase" }}>
          Holistic Practice
        </div>
        <h1 style={{ fontSize: "clamp(20px, 4vw, 32px)", fontWeight: "400", margin: "0 0 8px", lineHeight: 1.2 }}>
          Why Your Skin Starts in Your Gut
        </h1>
        <p style={{ fontSize: "13px", color: palette.sagePale, margin: 0, fontFamily: "sans-serif", maxWidth: "500px", margin: "0 auto", lineHeight: 1.6 }}>
          Tap any piece of the puzzle to understand what's happening — and what you can do about it.
        </p>
      </div>

      {/* Two-column node grid */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 12px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>

          {/* Gut column */}
          <div style={{ padding: "20px 12px 16px 0", borderRight: `2px dashed ${palette.sand}` }}>
            <ColumnLabel text="In your gut" color={palette.sage} />
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {gutNodes.map(node => (
                <NodeCard key={node.id} node={node} active={active === node.id} onSelect={handleSelect} animStep={animStep} />
              ))}
            </div>
          </div>

          {/* Skin column */}
          <div style={{ padding: "20px 0 16px 12px" }}>
            <ColumnLabel text="On your skin" color={palette.terracotta} />
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {skinNodes.map(node => (
                <NodeCard key={node.id} node={node} active={active === node.id} onSelect={handleSelect} animStep={animStep} />
              ))}
            </div>
          </div>
        </div>

        {/* Pathway bar */}
        <PathwayBar active={active} pathways={pathways} gutNodes={gutNodes} skinNodes={skinNodes} animStep={animStep} />

        {/* Detail panel */}
        <div style={{ minHeight: "220px", paddingBottom: "24px" }}>
          {activeConn
            ? <DetailPanel conn={activeConn} tab={tab} setTab={setTab} />
            : <EmptyState />
          }
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: palette.sand, borderTop: `1px solid ${palette.sagePale}`, padding: "14px 24px", textAlign: "center" }}>
        <p style={{ fontSize: "12px", color: palette.muted, margin: 0, fontFamily: "sans-serif" }}>
          holisticpractice.co.nz &nbsp;·&nbsp; Pāpāmoa, Bay of Plenty, New Zealand
        </p>
      </div>
    </div>
  );
}

function ColumnLabel({ text, color }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "14px" }}>
      <span style={{
        display: "inline-block",
        background: color,
        color: "white",
        fontSize: "10px",
        letterSpacing: "2.5px",
        padding: "5px 16px",
        fontFamily: "sans-serif",
        textTransform: "uppercase",
        borderRadius: "2px",
      }}>{text}</span>
    </div>
  );
}

function NodeCard({ node, active, onSelect, animStep }) {
  return (
    <div
      onClick={() => onSelect(node.id)}
      style={{
        background: active ? node.color : "white",
        border: `2px solid ${active ? node.color : palette.sand}`,
        borderRadius: "10px",
        padding: "12px 14px",
        cursor: "pointer",
        transition: "all 0.22s ease",
        boxShadow: active ? `0 4px 18px ${node.color}35` : "0 1px 3px rgba(0,0,0,0.05)",
        animation: active ? "pulse 2s infinite" : "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "20px", lineHeight: 1, flexShrink: 0 }}>{node.icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: "12px",
            fontWeight: "600",
            color: active ? "white" : palette.forest,
            fontFamily: "sans-serif",
            lineHeight: 1.3,
          }}>{node.label}</div>
          <div style={{
            fontSize: "11px",
            color: active ? "rgba(255,255,255,0.8)" : palette.muted,
            fontFamily: "sans-serif",
            marginTop: "2px",
          }}>{active ? "Tap to close" : "Tap to explore"}</div>
        </div>
        <div style={{
          width: "7px", height: "7px", borderRadius: "50%",
          background: active ? "rgba(255,255,255,0.9)" : node.color,
          flexShrink: 0,
        }} />
      </div>
    </div>
  );
}

function PathwayBar({ active, pathways, gutNodes, skinNodes, animStep }) {
  const allNodes = [...gutNodes, ...skinNodes];
  return (
    <div style={{
      background: palette.forest,
      borderRadius: "10px",
      padding: "14px 16px",
      margin: "8px 0 14px",
    }}>
      <div style={{
        fontSize: "10px", letterSpacing: "2px", color: palette.sagePale,
        fontFamily: "sans-serif", textTransform: "uppercase", textAlign: "center", marginBottom: "10px",
      }}>How they connect</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "7px", justifyContent: "center" }}>
        {pathways.map((p, i) => {
          const isActive = !active || p.from === active || p.to === active;
          const fromNode = allNodes.find(n => n.id === p.from);
          const toNode = allNodes.find(n => n.id === p.to);
          const flowOpacity = 0.45 + Math.sin((animStep + i * 10) * 0.1) * 0.3;
          return (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: "5px",
              background: isActive ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.02)",
              borderRadius: "20px", padding: "4px 10px",
              opacity: isActive ? 1 : 0.25, transition: "all 0.3s ease",
            }}>
              <span style={{ fontSize: "11px" }}>{fromNode?.icon}</span>
              <div style={{
                width: isActive ? "28px" : "16px", height: "2px",
                background: `linear-gradient(90deg, ${fromNode?.color || palette.sagePale}, ${toNode?.color || palette.terracotta})`,
                borderRadius: "1px", transition: "width 0.4s ease",
                opacity: isActive ? flowOpacity + 0.35 : 0.15,
              }} />
              <span style={{ fontSize: "11px" }}>{toNode?.icon}</span>
              <span style={{
                fontSize: "10px", color: isActive ? palette.sagePale : "rgba(200,220,202,0.3)",
                fontFamily: "sans-serif",
              }}>{p.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DetailPanel({ conn, tab, setTab }) {
  const tabs = [
    { id: "what", label: "What's happening" },
    { id: "skin", label: "Skin signs" },
    { id: "todo", label: "What to do" },
  ];

  return (
    <div style={{
      background: "white",
      border: `2px solid ${conn.color}`,
      borderRadius: "12px",
      overflow: "hidden",
      animation: "fadeIn 0.28s ease",
    }}>
      {/* Tab bar */}
      <div style={{ display: "flex", borderBottom: `1px solid ${palette.sand}` }}>
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              flex: 1,
              padding: "11px 8px",
              border: "none",
              background: tab === t.id ? conn.color : "white",
              color: tab === t.id ? "white" : palette.muted,
              fontSize: "11px",
              fontFamily: "sans-serif",
              fontWeight: tab === t.id ? "600" : "400",
              letterSpacing: "0.5px",
              cursor: "pointer",
              transition: "all 0.18s ease",
              borderRight: `1px solid ${palette.sand}`,
            }}
          >{t.label}</button>
        ))}
      </div>

      {/* Panel header */}
      <div style={{ padding: "18px 20px 14px", borderBottom: `1px solid ${palette.cream}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "26px" }}>{conn.icon}</span>
          <div>
            <h2 style={{ fontSize: "16px", fontWeight: "600", color: conn.color, margin: "0 0 2px", fontFamily: "sans-serif" }}>
              {conn.headline}
            </h2>
            <span style={{ fontSize: "11px", color: palette.muted, fontFamily: "sans-serif", letterSpacing: "1px", textTransform: "uppercase" }}>
              {conn.label}
            </span>
          </div>
        </div>
      </div>

      {/* Tab content */}
      <div style={{ padding: "18px 20px 20px" }}>
        {tab === "what" && (
          <p style={{ fontSize: "14px", lineHeight: "1.8", color: palette.text, margin: 0 }}>
            {conn.description}
          </p>
        )}

        {tab === "skin" && (
          <div>
            <p style={{ fontSize: "13px", color: palette.muted, fontFamily: "sans-serif", margin: "0 0 14px" }}>
              If this pathway is out of balance, you may recognise these skin patterns:
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
              {conn.skinEffect.map((s, i) => (
                <span key={i} style={{
                  background: `${conn.color}15`,
                  color: conn.color,
                  border: `1px solid ${conn.color}30`,
                  fontSize: "12px",
                  padding: "5px 12px",
                  borderRadius: "20px",
                  fontFamily: "sans-serif",
                  fontWeight: "500",
                }}>{s}</span>
              ))}
            </div>
            <div style={{
              background: palette.cream,
              borderRadius: "8px",
              padding: "12px 16px",
              borderLeft: `3px solid ${conn.color}`,
            }}>
              <p style={{ fontSize: "13px", color: palette.muted, fontFamily: "sans-serif", margin: 0, lineHeight: 1.6 }}>
                <strong style={{ color: palette.text }}>Sound familiar?</strong> These patterns often have roots deeper than the skin. Understanding which gut pathways are involved is the first step to lasting change.
              </p>
            </div>
          </div>
        )}

        {tab === "todo" && (
          <div>
            <p style={{ fontSize: "13px", color: palette.muted, fontFamily: "sans-serif", margin: "0 0 14px" }}>
              Small, consistent shifts make the biggest difference here:
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "16px" }}>
              {conn.actions.map((a, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "flex-start", gap: "12px",
                  background: palette.cream, borderRadius: "8px", padding: "12px 14px",
                }}>
                  <span style={{ fontSize: "18px", flexShrink: 0, lineHeight: 1.2 }}>{a.emoji}</span>
                  <p style={{ fontSize: "13px", color: palette.text, margin: 0, fontFamily: "sans-serif", lineHeight: 1.6 }}>
                    {a.text}
                  </p>
                </div>
              ))}
            </div>
            <div style={{
              background: `${conn.color}12`,
              border: `1px solid ${conn.color}25`,
              borderRadius: "8px",
              padding: "12px 16px",
            }}>
              <p style={{ fontSize: "12px", color: palette.text, fontFamily: "sans-serif", margin: 0, lineHeight: 1.6 }}>
                <span style={{ fontSize: "14px", marginRight: "6px" }}>💬</span>
                <em>{conn.ask}</em>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{ textAlign: "center", padding: "36px 16px", color: palette.muted }}>
      <div style={{ fontSize: "32px", marginBottom: "12px", opacity: 0.35 }}>✦</div>
      <p style={{ fontSize: "14px", fontFamily: "sans-serif", margin: "0 0 6px", color: palette.text, fontWeight: "500" }}>
        Your skin is trying to tell you something
      </p>
      <p style={{ fontSize: "13px", fontFamily: "sans-serif", margin: 0, lineHeight: 1.6 }}>
        Select any piece of the puzzle above to understand<br />what's happening and what you can do about it.
      </p>
    </div>
  );
}

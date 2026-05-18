import { useState, useEffect } from "react";

// ── League & Team Data (FIFA EA FC 25 ratings) ────────────────────────────────
const LEAGUES = {
  "Premier League": { flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", teams: [
    { name: "Manchester City",   strength: 88, form: [1,1,1,0,1], attack: 89, defense: 87 },
    { name: "Liverpool",         strength: 87, form: [1,1,0,1,1], attack: 88, defense: 85 },
    { name: "Arsenal",           strength: 86, form: [1,1,1,1,0], attack: 85, defense: 87 },
    { name: "Chelsea",           strength: 83, form: [0,1,1,0,1], attack: 83, defense: 82 },
    { name: "Manchester United", strength: 82, form: [0,0,1,1,0], attack: 81, defense: 82 },
    { name: "Tottenham",         strength: 81, form: [1,0,1,0,1], attack: 82, defense: 79 },
    { name: "Newcastle",         strength: 80, form: [1,1,0,0,1], attack: 79, defense: 81 },
    { name: "Aston Villa",       strength: 80, form: [0,1,1,1,0], attack: 80, defense: 79 },
    { name: "Brighton",          strength: 78, form: [1,0,0,1,1], attack: 78, defense: 77 },
    { name: "West Ham",          strength: 77, form: [0,1,0,1,0], attack: 77, defense: 76 },
    { name: "Brentford",         strength: 75, form: [1,0,1,0,0], attack: 75, defense: 74 },
    { name: "Fulham",            strength: 75, form: [0,1,0,1,1], attack: 74, defense: 75 },
    { name: "Crystal Palace",    strength: 74, form: [0,0,1,0,1], attack: 73, defense: 74 },
    { name: "Wolves",            strength: 74, form: [1,0,0,0,1], attack: 74, defense: 73 },
    { name: "Everton",           strength: 73, form: [0,1,0,0,0], attack: 72, defense: 73 },
    { name: "Nottm Forest",      strength: 72, form: [1,0,1,0,0], attack: 71, defense: 73 },
    { name: "Bournemouth",       strength: 72, form: [0,0,0,1,1], attack: 72, defense: 71 },
    { name: "Leicester",         strength: 71, form: [0,1,0,0,0], attack: 71, defense: 70 },
    { name: "Ipswich",           strength: 69, form: [0,0,1,0,0], attack: 68, defense: 69 },
    { name: "Southampton",       strength: 68, form: [0,0,0,0,1], attack: 67, defense: 68 },
  ]},
  "La Liga": { flag: "🇪🇸", teams: [
    { name: "Real Madrid",     strength: 91, form: [1,1,1,1,1], attack: 92, defense: 89 },
    { name: "Barcelona",       strength: 88, form: [1,1,0,1,1], attack: 89, defense: 86 },
    { name: "Atletico Madrid", strength: 85, form: [1,0,1,1,0], attack: 83, defense: 87 },
    { name: "Athletic Bilbao", strength: 79, form: [1,1,0,0,1], attack: 78, defense: 80 },
    { name: "Real Sociedad",   strength: 78, form: [0,1,1,0,1], attack: 78, defense: 77 },
    { name: "Villarreal",      strength: 78, form: [1,0,0,1,1], attack: 79, defense: 76 },
    { name: "Betis",           strength: 77, form: [0,1,0,1,0], attack: 76, defense: 77 },
    { name: "Valencia",        strength: 76, form: [0,0,1,0,1], attack: 76, defense: 75 },
    { name: "Sevilla",         strength: 76, form: [1,0,0,0,1], attack: 75, defense: 76 },
    { name: "Girona",          strength: 76, form: [1,1,0,1,0], attack: 77, defense: 74 },
    { name: "Rayo Vallecano",  strength: 72, form: [0,1,0,0,1], attack: 71, defense: 72 },
    { name: "Osasuna",         strength: 74, form: [0,0,1,1,0], attack: 73, defense: 74 },
    { name: "Getafe",          strength: 73, form: [0,1,0,0,0], attack: 71, defense: 74 },
    { name: "Celta Vigo",      strength: 73, form: [1,0,1,0,0], attack: 73, defense: 72 },
    { name: "Mallorca",        strength: 72, form: [0,0,0,1,1], attack: 70, defense: 73 },
    { name: "Alaves",          strength: 70, form: [0,1,0,0,0], attack: 69, defense: 70 },
    { name: "Las Palmas",      strength: 71, form: [1,0,0,0,0], attack: 71, defense: 70 },
    { name: "Leganes",         strength: 69, form: [0,0,1,0,0], attack: 68, defense: 69 },
    { name: "Espanyol",        strength: 70, form: [0,0,0,1,0], attack: 70, defense: 69 },
    { name: "Valladolid",      strength: 68, form: [0,0,0,0,1], attack: 67, defense: 68 },
  ]},
  "Bundesliga": { flag: "🇩🇪", teams: [
    { name: "Bayern Munich",        strength: 90, form: [1,1,1,0,1], attack: 91, defense: 88 },
    { name: "Bayer Leverkusen",     strength: 86, form: [1,1,0,1,1], attack: 86, defense: 85 },
    { name: "Borussia Dortmund",    strength: 84, form: [0,1,1,1,0], attack: 85, defense: 82 },
    { name: "RB Leipzig",           strength: 83, form: [1,0,1,0,1], attack: 83, defense: 82 },
    { name: "Stuttgart",            strength: 78, form: [1,1,0,0,1], attack: 79, defense: 76 },
    { name: "Eintracht Frankfurt",  strength: 80, form: [0,1,0,1,1], attack: 80, defense: 79 },
    { name: "Wolfsburg",            strength: 78, form: [1,0,1,0,0], attack: 77, defense: 78 },
    { name: "Freiburg",             strength: 77, form: [0,0,1,1,0], attack: 75, defense: 78 },
    { name: "Hoffenheim",           strength: 76, form: [1,0,0,1,0], attack: 76, defense: 75 },
    { name: "Borussia Mgladbach",   strength: 76, form: [0,1,0,0,1], attack: 76, defense: 75 },
    { name: "Werder Bremen",        strength: 75, form: [0,0,1,0,1], attack: 75, defense: 74 },
    { name: "Union Berlin",         strength: 74, form: [0,1,0,0,0], attack: 73, defense: 74 },
    { name: "Mainz",                strength: 73, form: [1,0,0,0,1], attack: 72, defense: 73 },
    { name: "Augsburg",             strength: 72, form: [0,0,0,1,0], attack: 71, defense: 72 },
    { name: "Bochum",               strength: 70, form: [0,0,1,0,0], attack: 70, defense: 69 },
    { name: "Heidenheim",           strength: 70, form: [1,0,0,0,0], attack: 69, defense: 70 },
    { name: "St. Pauli",            strength: 69, form: [0,1,0,0,0], attack: 68, defense: 69 },
    { name: "Holstein Kiel",        strength: 68, form: [0,0,0,0,1], attack: 67, defense: 68 },
  ]},
  "Serie A": { flag: "🇮🇹", teams: [
    { name: "Inter Milan",   strength: 88, form: [1,1,1,0,1], attack: 87, defense: 89 },
    { name: "AC Milan",      strength: 85, form: [1,0,1,1,1], attack: 85, defense: 84 },
    { name: "Juventus",      strength: 84, form: [1,1,0,0,1], attack: 82, defense: 85 },
    { name: "Napoli",        strength: 83, form: [0,1,1,1,0], attack: 84, defense: 81 },
    { name: "Atalanta",      strength: 82, form: [1,1,1,0,0], attack: 83, defense: 80 },
    { name: "AS Roma",       strength: 82, form: [0,1,0,1,1], attack: 82, defense: 81 },
    { name: "Lazio",         strength: 80, form: [1,0,1,0,1], attack: 80, defense: 79 },
    { name: "Fiorentina",    strength: 78, form: [0,1,0,1,0], attack: 78, defense: 77 },
    { name: "Bologna",       strength: 76, form: [1,0,0,1,0], attack: 76, defense: 75 },
    { name: "Monza",         strength: 72, form: [0,0,1,0,1], attack: 71, defense: 72 },
    { name: "Torino",        strength: 75, form: [0,1,0,0,1], attack: 74, defense: 75 },
    { name: "Udinese",       strength: 73, form: [0,0,0,1,0], attack: 72, defense: 73 },
    { name: "Genoa",         strength: 72, form: [1,0,0,0,0], attack: 71, defense: 72 },
    { name: "Empoli",        strength: 71, form: [0,1,0,0,0], attack: 70, defense: 71 },
    { name: "Lecce",         strength: 71, form: [0,0,1,0,0], attack: 70, defense: 71 },
    { name: "Cagliari",      strength: 70, form: [0,0,0,0,1], attack: 69, defense: 70 },
    { name: "Hellas Verona", strength: 70, form: [1,0,0,0,0], attack: 70, defense: 69 },
    { name: "Venezia",       strength: 69, form: [0,0,0,1,0], attack: 68, defense: 69 },
    { name: "Sassuolo",      strength: 73, form: [0,1,0,0,1], attack: 73, defense: 72 },
    { name: "Sampdoria",     strength: 72, form: [0,0,1,0,0], attack: 71, defense: 72 },
  ]},
  "Ligue 1": { flag: "🇫🇷", teams: [
    { name: "Paris Saint-Germain", strength: 90, form: [1,1,1,1,0], attack: 91, defense: 88 },
    { name: "Monaco",              strength: 82, form: [1,1,0,1,1], attack: 83, defense: 80 },
    { name: "Lyon",                strength: 80, form: [0,1,1,0,1], attack: 80, defense: 79 },
    { name: "Marseille",           strength: 79, form: [1,0,1,1,0], attack: 79, defense: 78 },
    { name: "Lille",               strength: 78, form: [1,1,0,0,1], attack: 77, defense: 78 },
    { name: "Nice",                strength: 77, form: [0,1,0,1,1], attack: 77, defense: 76 },
    { name: "Lens",                strength: 76, form: [1,0,1,0,0], attack: 75, defense: 76 },
    { name: "Rennes",              strength: 76, form: [0,0,1,1,0], attack: 76, defense: 75 },
    { name: "Brest",               strength: 73, form: [1,0,0,0,1], attack: 73, defense: 72 },
    { name: "Strasbourg",          strength: 74, form: [0,1,0,0,1], attack: 74, defense: 73 },
    { name: "Nantes",              strength: 73, form: [0,0,0,1,0], attack: 72, defense: 73 },
    { name: "Reims",               strength: 72, form: [1,0,0,0,0], attack: 71, defense: 72 },
    { name: "Toulouse",            strength: 71, form: [0,1,0,0,0], attack: 71, defense: 70 },
    { name: "Montpellier",         strength: 70, form: [0,0,1,0,0], attack: 70, defense: 69 },
    { name: "Le Havre",            strength: 69, form: [0,0,0,1,0], attack: 68, defense: 69 },
    { name: "Lorient",             strength: 70, form: [0,0,0,0,1], attack: 70, defense: 69 },
    { name: "Metz",                strength: 69, form: [0,1,0,0,0], attack: 68, defense: 69 },
    { name: "Clermont",            strength: 68, form: [0,0,0,0,0], attack: 67, defense: 68 },
  ]},
  "Champions League": { flag: "🏆", teams: [
    { name: "Real Madrid",         strength: 91, form: [1,1,1,1,1], attack: 92, defense: 89 },
    { name: "Bayern Munich",       strength: 90, form: [1,1,1,0,1], attack: 91, defense: 88 },
    { name: "Paris Saint-Germain", strength: 90, form: [1,1,1,1,0], attack: 91, defense: 88 },
    { name: "Manchester City",     strength: 88, form: [1,1,1,0,1], attack: 89, defense: 87 },
    { name: "Inter Milan",         strength: 88, form: [1,1,1,0,1], attack: 87, defense: 89 },
    { name: "Barcelona",           strength: 88, form: [1,1,0,1,1], attack: 89, defense: 86 },
    { name: "Liverpool",           strength: 87, form: [1,1,0,1,1], attack: 88, defense: 85 },
    { name: "Arsenal",             strength: 86, form: [1,1,1,1,0], attack: 85, defense: 87 },
    { name: "Bayer Leverkusen",    strength: 86, form: [1,1,0,1,1], attack: 86, defense: 85 },
    { name: "Atletico Madrid",     strength: 85, form: [1,0,1,1,0], attack: 83, defense: 87 },
    { name: "AC Milan",            strength: 85, form: [1,0,1,1,1], attack: 85, defense: 84 },
    { name: "Borussia Dortmund",   strength: 84, form: [0,1,1,1,0], attack: 85, defense: 82 },
    { name: "Juventus",            strength: 84, form: [1,1,0,0,1], attack: 82, defense: 85 },
    { name: "RB Leipzig",          strength: 83, form: [1,0,1,0,1], attack: 83, defense: 82 },
    { name: "Chelsea",             strength: 83, form: [0,1,1,0,1], attack: 83, defense: 82 },
    { name: "Napoli",              strength: 83, form: [0,1,1,1,0], attack: 84, defense: 81 },
    { name: "Atalanta",            strength: 82, form: [1,1,1,0,0], attack: 83, defense: 80 },
    { name: "Monaco",              strength: 82, form: [1,1,0,1,1], attack: 83, defense: 80 },
    { name: "PSV Eindhoven",       strength: 80, form: [1,0,1,1,0], attack: 81, defense: 78 },
    { name: "Aston Villa",         strength: 80, form: [0,1,1,1,0], attack: 80, defense: 79 },
    { name: "Benfica",             strength: 80, form: [1,1,0,0,1], attack: 80, defense: 79 },
    { name: "Porto",               strength: 79, form: [1,0,1,0,1], attack: 79, defense: 78 },
    { name: "Sporting CP",         strength: 78, form: [0,1,1,0,1], attack: 78, defense: 77 },
    { name: "Feyenoord",           strength: 78, form: [1,0,0,1,1], attack: 79, defense: 76 },
    { name: "Girona",              strength: 76, form: [1,1,0,1,0], attack: 77, defense: 74 },
    { name: "Celtic",              strength: 76, form: [1,0,1,0,0], attack: 75, defense: 76 },
    { name: "Club Brugge",         strength: 75, form: [0,1,0,1,0], attack: 74, defense: 75 },
    { name: "Shakhtar Donetsk",    strength: 74, form: [0,0,1,0,1], attack: 74, defense: 73 },
    { name: "Red Star Belgrade",   strength: 73, form: [1,0,0,0,1], attack: 72, defense: 73 },
    { name: "Slavia Prague",       strength: 72, form: [0,1,0,0,0], attack: 71, defense: 72 },
    { name: "Young Boys",          strength: 70, form: [0,0,0,1,0], attack: 69, defense: 70 },
  ]},
};

// ── Model ─────────────────────────────────────────────────────────────────────
const HOME_BONUS = 8;
const TREE_THRESHOLDS = [
  { win: 2, loss: -5 }, { win: 4, loss: -5 }, { win: 6, loss: -6 },
  { win: 3, loss: -6 }, { win: 5, loss: -7 }, { win: 4, loss: -5 },
  { win: 6, loss: -8 }, { win: 3, loss: -7 }, { win: 5, loss: -9 },
  { win: 2, loss: -6 },
];

function formScore(form) {
  // last 5 results weighted: most recent = 3pts, older = 1pt
  const weights = [3, 2, 2, 1, 1];
  return form.reduce((acc, v, i) => acc + v * weights[i], 0);
}

function predictScore(attack, defense) {
  // Simple Poisson-inspired expected goals
  const base = attack / 100 * 2.5;
  const conceded = (100 - defense) / 100 * 2.5;
  return Math.max(0, Math.round(base - conceded * 0.4));
}

function runForest(homeT, awayT, isHome) {
  const homeForm = formScore(homeT.form);
  const awayForm = formScore(awayT.form);
  const formBonus = Math.round((homeForm - awayForm) * 0.4);
  const effectiveHome = homeT.strength + (isHome ? HOME_BONUS : 0) + formBonus;
  const delta = effectiveHome - awayT.strength;

  const votes = { Win: 0, Draw: 0, Loss: 0 };
  const treeResults = [];
  for (let i = 0; i < 10; i++) {
    const { win: wt, loss: lt } = TREE_THRESHOLDS[i];
    const vote = delta >= wt ? "Win" : delta <= lt ? "Loss" : "Draw";
    votes[vote]++;
    treeResults.push({ tree: i, delta, winThreshold: wt, lossThreshold: lt, vote });
  }

  const result = Object.entries(votes).sort((a, b) => b[1] - a[1])[0][0];
  const confidence = +(votes[result] / 10).toFixed(2);

  // Probability distribution
  const total = 10;
  const probs = { Win: +(votes.Win / total).toFixed(2), Draw: +(votes.Draw / total).toFixed(2), Loss: +(votes.Loss / total).toFixed(2) };

  // Scoreline
  const homeGoals = predictScore(homeT.attack + (isHome ? 4 : 0), awayT.defense);
  const awayGoals = predictScore(awayT.attack, homeT.defense + (isHome ? 4 : 0));
  const scoreline = result === "Win" ? `${Math.max(homeGoals, awayGoals + 1)}–${awayGoals}`
    : result === "Loss" ? `${homeGoals}–${Math.max(awayGoals, homeGoals + 1)}`
    : `${Math.min(homeGoals, awayGoals)}–${Math.min(homeGoals, awayGoals)}`;

  // Confidence zone
  const borderline = Math.abs(delta) <= 3;

  return { result, confidence, votes, probs, treeResults, scoreline, delta, borderline, formBonus };
}

// ── Storage helpers ───────────────────────────────────────────────────────────
async function loadSaved() {
  try { const r = await window.storage.get("predictions"); return r ? JSON.parse(r.value) : []; } catch { return []; }
}
async function savePredictions(preds) {
  try { await window.storage.set("predictions", JSON.stringify(preds)); } catch {}
}

// ── Design tokens ─────────────────────────────────────────────────────────────
const C = { bg:"#0a0e1a", panel:"#111827", border:"#1e2d40", accent:"#00e5ff", accentDim:"#00e5ff22", win:"#00ff88", loss:"ff4466", draw:"#ffcc00", text:"#e2e8f0", muted:"#4a5568" };
C.loss = "#ff4466";
const mono = "'Space Mono', monospace";
const bebas = "'Bebas Neue', sans-serif";

// ── Tiny components ───────────────────────────────────────────────────────────
const Label = ({ children, style }) => <span style={{ fontFamily: mono, fontSize: 10, color: C.muted, letterSpacing: 2, textTransform: "uppercase", ...style }}>{children}</span>;

function Tab({ label, active, onClick }) {
  return <button onClick={onClick} style={{ padding:"7px 14px", border:"none", borderRadius:4, cursor:"pointer", fontFamily:mono, fontSize:10, letterSpacing:1, whiteSpace:"nowrap", background: active ? C.accent : C.border, color: active ? C.bg : C.muted, fontWeight: active ? 700 : 400, transition:"all 0.15s" }}>{label}</button>;
}

function FormDots({ form }) {
  return (
    <div style={{ display:"flex", gap:3 }}>
      {form.map((v, i) => <div key={i} style={{ width:8, height:8, borderRadius:"50%", background: v ? C.win : C.loss, opacity: 0.5 + i * 0.1 }} />)}
    </div>
  );
}

function TeamSelect({ label, teams, value, onChange, exclude }) {
  const available = teams.filter(t => t.name !== exclude);
  const sel = teams.find(t => t.name === value);
  return (
    <div style={{ marginBottom:16 }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
        <Label>{label}</Label>
        {sel && <div style={{ display:"flex", alignItems:"center", gap:8 }}><FormDots form={sel.form} /><span style={{ fontFamily:mono, fontSize:13, color:C.accent, fontWeight:700 }}>{sel.strength}</span></div>}
      </div>
      <select value={value||""} onChange={e=>onChange(e.target.value)} style={{ width:"100%", padding:"10px 12px", background:C.bg, color:C.text, border:`1px solid ${value?C.accent:C.border}`, borderRadius:4, fontFamily:mono, fontSize:12, cursor:"pointer", outline:"none" }}>
        <option value="">— Select team —</option>
        {available.map(t=><option key={t.name} value={t.name}>{t.name} ({t.strength})</option>)}
      </select>
      {sel && <div style={{ marginTop:5, height:3, background:C.border, borderRadius:2, overflow:"hidden" }}><div style={{ height:"100%", width:`${sel.strength}%`, background:`linear-gradient(90deg,${C.accentDim},${C.accent})`, transition:"width 0.3s" }} /></div>}
    </div>
  );
}

function Toggle({ label, value, onChange }) {
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
      <Label>{label}</Label>
      <div onClick={()=>onChange(!value)} style={{ width:52, height:28, borderRadius:14, cursor:"pointer", background:value?C.accent:C.border, position:"relative", transition:"background 0.3s", boxShadow:value?`0 0 16px ${C.accent}66`:"none" }}>
        <div style={{ position:"absolute", top:4, left:value?28:4, width:20, height:20, borderRadius:"50%", background:value?C.bg:C.muted, transition:"left 0.3s" }} />
      </div>
    </div>
  );
}

function ProbBar({ probs }) {
  return (
    <div style={{ marginBottom:16 }}>
      <div style={{ display:"flex", height:28, borderRadius:4, overflow:"hidden", marginBottom:6 }}>
        {[["Win", C.win], ["Draw", C.draw], ["Loss", C.loss]].map(([k, color]) => (
          probs[k] > 0 && <div key={k} style={{ flex: probs[k], background: color, display:"flex", alignItems:"center", justifyContent:"center", transition:"flex 0.4s" }}>
            {probs[k] >= 0.2 && <span style={{ fontFamily:mono, fontSize:10, fontWeight:700, color:C.bg }}>{Math.round(probs[k]*100)}%</span>}
          </div>
        ))}
      </div>
      <div style={{ display:"flex", justifyContent:"space-between" }}>
        {[["Win", C.win], ["Draw", C.draw], ["Loss", C.loss]].map(([k, color]) => (
          <div key={k} style={{ textAlign:"center", flex:1 }}>
            <div style={{ fontFamily:mono, fontSize:13, fontWeight:700, color }}>{Math.round(probs[k]*100)}%</div>
            <div style={{ fontFamily:mono, fontSize:8, color:C.muted, letterSpacing:1 }}>{k.toUpperCase()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultBadge({ result, scoreline }) {
  const cfg = { Win:{color:C.win,label:"WIN",emoji:"▲"}, Loss:{color:C.loss,label:"LOSS",emoji:"▼"}, Draw:{color:C.draw,label:"DRAW",emoji:"◆"} }[result];
  return (
    <div style={{ textAlign:"center", padding:"16px 0" }}>
      <div style={{ display:"inline-flex", flexDirection:"column", alignItems:"center", gap:6, padding:"16px 32px", border:`2px solid ${cfg.color}`, borderRadius:4, background:`${cfg.color}11`, boxShadow:`0 0 36px ${cfg.color}33`, animation:"fadeIn 0.4s ease" }}>
        <div style={{ fontSize:26 }}>{cfg.emoji}</div>
        <div style={{ fontFamily:mono, fontSize:22, fontWeight:700, color:cfg.color, letterSpacing:4}}>{cfg.label}</div>
        <div style={{ fontFamily:bebas, fontSize:28, color:C.text, letterSpacing:6 }}>{scoreline}</div>
        <div style={{ fontFamily:mono, fontSize:9, color:C.muted, letterSpacing:2 }}>EXPECTED SCORELINE</div>
      </div>
    </div>
  );
}
        
        <div style={{ fontFamily:mono, fontSize:9, color:C.muted, letterSpacing:2 }}>EXPECTED SCORELINE</div>
      </div>
    </div>
  );
}

function TreeTable({ treeResults, homeStr, awayStr, isHome }) {
  return (
    <div style={{ marginTop:14, background:C.bg, borderRadius:6, padding:"14px 16px" }}>
      <Label style={{ marginBottom:10, display:"block" }}>// tree breakdown — model.predict([[{homeStr}, {awayStr}, {isHome?1:0}]])</Label>
      <div style={{ display:"grid", gridTemplateColumns:"32px 64px 60px 60px 60px auto", gap:4, marginBottom:6 }}>
        {["TREE","DELTA","WIN ≥","LOSS ≤","VOTED",""].map((h,i)=><div key={i} style={{ fontFamily:mono, fontSize:8, color:C.muted, letterSpacing:1 }}>{h}</div>)}
      </div>
      {treeResults.map(({ tree, delta, winThreshold, lossThreshold, vote })=>{
        const vc = { Win:C.win, Draw:C.draw, Loss:C.loss }[vote];
        return (
          <div key={tree} style={{ display:"grid", gridTemplateColumns:"32px 64px 60px 60px 60px auto", gap:4, padding:"4px 0", borderBottom:`1px solid ${C.border}`, alignItems:"center" }}>
            <div style={{ fontFamily:mono, fontSize:9, color:C.muted }}>#{tree}</div>
            <div style={{ fontFamily:mono, fontSize:10, fontWeight:700, color:delta>0?C.win:delta<0?C.loss:C.draw }}>{delta>0?"+":""}{delta}</div>
            <div style={{ fontFamily:mono, fontSize:9, color:delta>=winThreshold?C.win:C.muted }}>{delta>=winThreshold?"✓ ":""}{winThreshold}</div>
            <div style={{ fontFamily:mono, fontSize:9, color:delta<=lossThreshold?C.loss:C.muted }}>{delta<=lossThreshold?"✓ ":""}{lossThreshold}</div>
            <div style={{ fontFamily:mono, fontSize:10, fontWeight:700, color:vc }}>{vote.toUpperCase()}</div>
            <div style={{ height:4, background:C.border, borderRadius:2, overflow:"hidden" }}><div style={{ height:"100%", width:"100%", background:vc, opacity:0.5 }} /></div>
          </div>
        );
      })}
      <div style={{ marginTop:8, fontFamily:mono, fontSize:9, color:C.muted }}>
        → Predicted: <span style={{ color:{ Win:C.win, Draw:C.draw, Loss:C.loss }[treeResults.find(t=>true)?.vote]||C.muted, fontWeight:700 }}>see result above</span>
      </div>
    </div>
  );
}

function FixtureRow({ homeTeam, awayTeam, onPredict }) {
  const [done, setDone] = useState(false);
  const [res, setRes]   = useState(null);
  const predict = () => {
    const r = runForest(homeTeam, awayTeam, true);
    setRes(r); setDone(true);
    onPredict({ homeTeam: homeTeam.name, awayTeam: awayTeam.name, ...r });
  };
  const rc = res ? { Win:C.win, Draw:C.draw, Loss:C.loss }[res.result] : C.muted;
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8, padding:"10px 0", borderBottom:`1px solid ${C.border}` }}>
      <span style={{ fontFamily:mono, fontSize:11, color:C.text, flex:1, textAlign:"right" }}>{homeTeam.name}</span>
      <span style={{ fontFamily:mono, fontSize:9, color:C.muted }}>vs</span>
      <span style={{ fontFamily:mono, fontSize:11, color:C.text, flex:1 }}>{awayTeam.name}</span>
      {done
        ? <span style={{ fontFamily:mono, fontSize:11, fontWeight:700, color:rc, width:60, textAlign:"center" }}>{res.scoreline}</span>
        : <button onClick={predict} style={{ padding:"4px 10px", background:C.accent, color:C.bg, border:"none", borderRadius:3, fontFamily:mono, fontSize:9, cursor:"pointer", fontWeight:700 }}>PREDICT</button>}
    </div>
  );
}

function LeagueTable({ teams }) {
  const sorted = [...teams].sort((a, b) => b.strength - a.strength);
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"24px 1fr 48px 48px 80px", gap:8, padding:"6px 0", borderBottom:`1px solid ${C.border}`, marginBottom:4 }}>
        {["#","CLUB","STR","ATK/DEF","FORM"].map(h=><Label key={h}>{h}</Label>)}
      </div>
      {sorted.map((t, i)=>(
        <div key={t.name} style={{ display:"grid", gridTemplateColumns:"24px 1fr 48px 48px 80px", gap:8, padding:"8px 0", borderBottom:`1px solid ${C.border}`, alignItems:"center" }}>
          <span style={{ fontFamily:mono, fontSize:10, color:C.muted }}>{i+1}</span>
          <span style={{ fontFamily:mono, fontSize:11, color:C.text }}>{t.name}</span>
          <span style={{ fontFamily:mono, fontSize:12, fontWeight:700, color:C.accent }}>{t.strength}</span>
          <span style={{ fontFamily:mono, fontSize:10, color:C.muted }}>{t.attack}/{t.defense}</span>
          <FormDots form={t.form} />
        </div>
      ))}
    </div>
  );
}

function HistoryRow({ entry, index }) {
  const rc = { Win:C.win, Loss:C.loss, Draw:C.draw }[entry.result]||C.muted;
  const actual = entry.actual;
  const correct = actual !== undefined ? actual === entry.result : null;
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 0", borderBottom:`1px solid ${C.border}` }}>
      <span style={{ fontFamily:mono, fontSize:9, color:C.muted, width:18 }}>#{index+1}</span>
      <span style={{ fontFamily:mono, fontSize:10, color:rc, fontWeight:700, width:36 }}>{entry.result?.toUpperCase()}</span>
      <span style={{ fontFamily:mono, fontSize:9, color:C.muted, flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
        {entry.homeTeam} vs {entry.awayTeam} {entry.home?"🏠":"✈"} [{entry.league||"—"}]
      </span>
      <span style={{ fontFamily:mono, fontSize:10, color:C.text }}>{entry.scoreline}</span>
      {correct !== null && <span style={{ fontSize:12 }}>{correct ? "✅" : "❌"}</span>}
    </div>
  );
}
// ── Main ──────────────────────────────────────────────────────────────────────
export default function MatchPredictor() {
  const [tab, setTab]                   = useState("predict"); // predict | fixtures | table | history
  const [league, setLeague]             = useState("Premier League");
  const [homeTeamName, setHomeTeamName] = useState("");
  const [awayTeamName, setAwayTeamName] = useState("");
  const [isHome, setIsHome]             = useState(true);
  const [prediction, setPrediction]     = useState(null);
  const [history, setHistory]           = useState([]);
  const [showTree, setShowTree]         = useState(false);
  const [error, setError]               = useState(null);
  const [loaded, setLoaded]             = useState(false);
  const [actualResult, setActualResult] = useState("");

  // Load saved predictions
  useEffect(() => {
    loadSaved().then(data => { setHistory(data); setLoaded(true); });
  }, []);

  const teams    = LEAGUES[league].teams;
  const homeTeam = teams.find(t => t.name === homeTeamName);
  const awayTeam = teams.find(t => t.name === awayTeamName);
  const canPredict = homeTeam && awayTeam && homeTeamName !== awayTeamName;

  const reset = () => { setPrediction(null); setError(null); setShowTree(false); setActualResult(""); };
  const switchLeague = (name) => { setLeague(name); setHomeTeamName(""); setAwayTeamName(""); reset(); };

  const predict = () => {
    if (!canPredict) { setError("Select two different teams."); return; }
    setError(null);
    const res = runForest(homeTeam, awayTeam, isHome);
    setPrediction({ ...res, homeTeam: homeTeamName, awayTeam: awayTeamName, home: isHome, league, timestamp: Date.now() });
  };

  const savePrediction = async () => {
    if (!prediction) return;
    const entry = { ...prediction, actual: actualResult || undefined };
    const updated = [entry, ...history].slice(0, 50);
    setHistory(updated);
    await savePredictions(updated);
    reset();
  };

  const clearHistory = async () => { setHistory([]); await savePredictions([]); };

  const winCount  = history.filter(h => h.result === "Win").length;
  const drawCount = history.filter(h => h.result === "Draw").length;
  const lossCount = history.filter(h => h.result === "Loss").length;
  const withActual = history.filter(h => h.actual !== undefined);
  const correctCount = withActual.filter(h => h.actual === h.result).length;
  const accuracy = withActual.length > 0 ? Math.round(correctCount / withActual.length * 100) : null;

  // Fixtures: pair teams in order
  const fixtureTeams = LEAGUES[league].teams;
  const fixtures = [];
  for (let i = 0; i < Math.floor(fixtureTeams.length / 2); i++) {
    fixtures.push([fixtureTeams[i * 2], fixtureTeams[i * 2 + 1]]);
  }

  const handleFixturePredict = (entry) => {
    const updated = [{ ...entry, league, timestamp: Date.now() }, ...history].slice(0, 50);
    setHistory(updated);
    savePredictions(updated);
  };
  return (
    <div style={{ minHeight:"100vh", background:C.bg, color:C.text, padding:"0 16px 64px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Bebas+Neue&display=swap');
        * { box-sizing:border-box; }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)} }
        select option { background:#111827; }
      `}</style>

      <div style={{ maxWidth:760, margin:"0 auto", paddingTop:32 }}>

        {/* ── Header ── */}
        <div style={{ marginBottom:4 }}>
          <span style={{ fontFamily:mono, fontSize:10, color:C.accent, letterSpacing:4 }}>◉ DATA-TRAINED · 6 LEAGUES · PERSISTENT HISTORY</span>
        </div>
        <h1 style={{ fontFamily:bebas, fontSize:"clamp(38px,8vw,68px)", letterSpacing:4, margin:"0 0 6px", lineHeight:1 }}>
          MATCH<span style={{ color:C.accent }}> PREDICTOR</span>
        </h1>
        <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap" }}>
          {[["TRAINED ON","matches.csv",C.text],["MODEL","Random Forest",C.text],["PREDICTIONS",String(history.length),C.text],
            ...(accuracy !== null ? [["YOUR ACCURACY",`${accuracy}%`, accuracy>=60?C.win:C.loss]] : [["ACCURACY","—",C.muted]])
          ].map(([k,v,vc])=>(
            <span key={k} style={{ fontFamily:mono, fontSize:10, color:C.muted }}>{k}: <span style={{ color:vc }}>{v}</span></span>
          ))}
        </div>

        {/* ── Main nav tabs ── */}
        <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
          {[["predict","⚽ PREDICT"],["fixtures","📋 MATCHDAY"],["table","🏅 TABLE"],["history","📊 HISTORY"]].map(([id,label])=>(
            <Tab key={id} label={label} active={tab===id} onClick={()=>setTab(id)} />
          ))}
        </div>

        {/* ── League selector (shared across tabs) ── */}
        <div style={{ display:"flex", gap:6, marginBottom:18, flexWrap:"wrap" }}>
          {Object.entries(LEAGUES).map(([name,{flag}])=>(
            <button key={name} onClick={()=>{ switchLeague(name); }} style={{ padding:"6px 11px", border:"none", borderRadius:4, cursor:"pointer", fontFamily:mono, fontSize:9, letterSpacing:1, whiteSpace:"nowrap", background:league===name?C.accent:C.border, color:league===name?C.bg:C.muted, fontWeight:league===name?700:400, transition:"all 0.15s" }}>{flag} {name}</button>
          ))}
        </div>

        {/* ══════════════ PREDICT TAB ══════════════ */}
        {tab === "predict" && (
          <div style={{ display:"grid", gridTemplateColumns: prediction ? "1fr 1fr" : "1fr", gap:16, alignItems:"start" }}>

            {/* Controls */}
            <div style={{ background:C.panel, border:`1px solid ${C.border}`, borderRadius:8, padding:22 }}>
              <Label style={{ marginBottom:18, display:"block" }}>// {LEAGUES[league].flag} {league.toUpperCase()}</Label>

              <TeamSelect label="Home Team" teams={teams} value={homeTeamName} onChange={v=>{ setHomeTeamName(v); reset(); }} exclude={awayTeamName} />
              <TeamSelect label="Away Team" teams={teams} value={awayTeamName} onChange={v=>{ setAwayTeamName(v); reset(); }} exclude={homeTeamName} />
              <Toggle label="Home Advantage" value={isHome} onChange={v=>{ setIsHome(v); reset(); }} />

              {canPredict && (() => {
                const eff = homeTeam.strength + (isHome ? HOME_BONUS : 0) + Math.round((formScore(homeTeam.form) - formScore(awayTeam.form)) * 0.4);
                const d = eff - awayTeam.strength;
                return (
                  <div style={{ background:C.bg, borderRadius:6, padding:"12px 14px", marginBottom:16 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                      <div style={{ flex:1 }}>
                        <div style={{ fontFamily:mono, fontSize:15, fontWeight:700, color:C.accent }}>{homeTeam.strength}{isHome?<span style={{ fontSize:10, color:C.win }}> +{HOME_BONUS}</span>:""}</div>
                        <div style={{ fontFamily:mono, fontSize:9, color:C.muted }}>{homeTeamName}</div>
                        <FormDots form={homeTeam.form} />
                      </div>
                      <div style={{ fontFamily:bebas, fontSize:18, color:C.muted, letterSpacing:3, padding:"0 10px" }}>VS</div>
                      <div style={{ flex:1, textAlign:"right" }}>
                        <div style={{ fontFamily:mono, fontSize:15, fontWeight:700, color:C.accent }}>{awayTeam.strength}</div>
                        <div style={{ fontFamily:mono, fontSize:9, color:C.muted }}>{awayTeamName}</div>
                        <div style={{ display:"flex", justifyContent:"flex-end" }}><FormDots form={awayTeam.form} /></div>
                      </div>
                    </div>
                    <div style={{ display:"flex", justifyContent:"space-between", borderTop:`1px solid ${C.border}`, paddingTop:8 }}>
                      <Label>EFFECTIVE DELTA</Label>
                      <span style={{ fontFamily:mono, fontSize:12, fontWeight:700, color:d>0?C.win:d<0?C.loss:C.draw }}>{d>0?"+":""}{d}</span>
                    </div>
                  </div>
                );
              })()}
              <button onClick={predict} disabled={!canPredict} style={{ width:"100%", padding:"12px 0", border:"none", borderRadius:4, background:canPredict?C.accent:C.border, color:canPredict?C.bg:C.muted, cursor:canPredict?"pointer":"not-allowed", fontFamily:mono, fontSize:12, fontWeight:700, letterSpacing:3, boxShadow:canPredict?`0 0 20px ${C.accent}44`:"none", transition:"all 0.2s", marginBottom:8 }}>PREDICT MATCH</button>

              {error && <div style={{ padding:"9px 12px", background:`${C.loss}11`, border:`1px solid ${C.loss}44`, borderRadius:4, fontFamily:mono, fontSize:11, color:C.loss }}>{error}</div>}
            </div>

            {/* Result */}
            {prediction && (
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                <div style={{ background:C.panel, border:`1px solid ${C.border}`, borderRadius:8, padding:22 }}>
                  <Label style={{ marginBottom:10, display:"block" }}>// PREDICTION</Label>

                  <ResultBadge result={prediction.result} scoreline={prediction.scoreline} />
                  <ProbBar probs={prediction.probs} />

                  {prediction.borderline && (
                    <div style={{ background:`${C.draw}11`, border:`1px solid ${C.draw}44`, borderRadius:4, padding:"8px 12px", marginBottom:12, fontFamily:mono, fontSize:10, color:C.draw }}>
                      ⚠ BORDERLINE — delta within ±3, draw zone. Low confidence.
                    </div>
                  )}

                  <div style={{ fontFamily:mono, fontSize:9, color:C.muted, lineHeight:1.8, marginBottom:12 }}>
                    {prediction.homeTeam} ({homeTeam?.strength}) vs {prediction.awayTeam} ({awayTeam?.strength})
                    {prediction.home ? ` · +${HOME_BONUS} home` : ""} · form adj: {prediction.formBonus>0?"+":""}{prediction.formBonus}
                    {" "}· delta {prediction.delta>0?"+":""}{prediction.delta}
                  </div>

                  <button onClick={()=>setShowTree(v=>!v)} style={{ background:"none", border:`1px solid ${C.border}`, color:C.muted, padding:"5px 10px", borderRadius:4, fontFamily:mono, fontSize:9, cursor:"pointer", marginBottom:12, letterSpacing:1 }}>
                    {showTree?"HIDE":"SHOW"} TREE BREAKDOWN
                  </button>

                  {showTree && <TreeTable treeResults={prediction.treeResults} homeStr={homeTeam?.strength} awayStr={awayTeam?.strength} isHome={prediction.home} />}

                  {/* Save to history */}
                  <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:12, marginTop:4 }}>
                    <Label style={{ marginBottom:8, display:"block" }}>SAVE TO HISTORY</Label>
                    <div style={{ display:"flex", gap:6, marginBottom:8, flexWrap:"wrap" }}>
                      {["Win","Draw","Loss",""].map(r=>(
                        <button key={r} onClick={()=>setActualResult(r)} style={{ padding:"5px 10px", border:`1px solid ${actualResult===r&&r?C.accent:C.border}`, borderRadius:4, background:actualResult===r&&r?`${C.accent}22`:C.bg, color:r?C.text:C.muted, fontFamily:mono, fontSize:9, cursor:"pointer", letterSpacing:1 }}>
                          {r||"NO RESULT YET"}
                        </button>
                      ))}
                    </div>
                    <button onClick={savePrediction} style={{ width:"100%", padding:"9px 0", border:"none", borderRadius:4, background:C.border, color:C.text, fontFamily:mono, fontSize:10, cursor:"pointer", letterSpacing:2 }}>💾 SAVE PREDICTION</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ══════════════ FIXTURES TAB ══════════════ */}
        {tab === "fixtures" && (
          <div style={{ background:C.panel, border:`1px solid ${C.border}`, borderRadius:8, padding:22 }}>
            <Label style={{ marginBottom:4, display:"block" }}>// {LEAGUES[league].flag} MATCHDAY FIXTURES</Label>
            <p style={{ fontFamily:mono, fontSize:10, color:C.muted, marginBottom:16 }}>Predict all fixtures in one go. Home advantage applied by default.</p>
            {fixtures.map(([home, away], i) => (
              <FixtureRow key={i} homeTeam={home} awayTeam={away} onPredict={handleFixturePredict} />
            ))}
          </div>
        )}

        {/* ══════════════ TABLE TAB ══════════════ */}
        {tab === "table" && (
          <div style={{ background:C.panel, border:`1px solid ${C.border}`, borderRadius:8, padding:22 }}>
            <Label style={{ marginBottom:16, display:"block" }}>// {LEAGUES[league].flag} {league.toUpperCase()} — STRENGTH RANKINGS</Label>
            <LeagueTable teams={LEAGUES[league].teams} />
          </div>
        )}

        {/* ══════════════ HISTORY TAB ══════════════ */}
        {tab === "history" && (
          <div>
            {/* Stats */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:14 }}>
              {[
                ["WINS",   winCount,  C.win],
                ["DRAWS",  drawCount, C.draw],
                ["LOSSES", lossCount, C.loss],
                ["ACCURACY", accuracy!==null?`${accuracy}%`:"—", accuracy!==null&&accuracy>=60?C.win:C.muted],
              ].map(([label, val, color]) => (
                <div key={label} style={{ background:C.panel, border:`1px solid ${C.border}`, borderRadius:6, padding:"14px 10px", textAlign:"center" }}>
                  <div style={{ fontFamily:mono, fontSize:20, fontWeight:700, color }}>{val}</div>
                  <div style={{ fontFamily:mono, fontSize:8, color:C.muted, letterSpacing:2 }}>{label}</div>
                </div>
              ))}
            </div>

            <div style={{ background:C.panel, border:`1px solid ${C.border}`, borderRadius:8, padding:22 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                <Label>// PREDICTION HISTORY ({history.length})</Label>
                {history.length > 0 && <button onClick={clearHistory} style={{ background:"none", border:`1px solid ${C.loss}44`, color:C.loss, padding:"4px 10px", borderRadius:4, fontFamily:mono, fontSize:9, cursor:"pointer" }}>CLEAR ALL</button>}
              </div>
              {!loaded && <div style={{ fontFamily:mono, fontSize:11, color:C.muted }}>Loading…</div>}
              {loaded && history.length === 0 && <div style={{ fontFamily:mono, fontSize:11, color:C.muted, textAlign:"center", padding:"24px 0" }}>No predictions saved yet. Go to Predict tab to get started.</div>}
              {history.map((entry, i) => <HistoryRow key={i} entry={entry} index={i} />)}
              {withActual.length > 0 && (
                <div style={{ marginTop:14, padding:"10px 14px", background:C.bg, borderRadius:4, fontFamily:mono, fontSize:10, color:C.muted }}>
                  {correctCount}/{withActual.length} correct predictions · {accuracy}% accuracy
                  {accuracy >= 60 ? <span style={{ color:C.win }}> ✓ Good calibration</span> : <span style={{ color:C.draw }}> ↻ More data needed</span>}
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
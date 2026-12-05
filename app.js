// Chess Profile: 6 level questions (scored) interleaved with 6 style questions (preference).
const LEVEL = [
 {q:"A king is attacked and cannot move away, block, or capture the attacker. What is this called?",
  o:["Checkmate","Stalemate","Zugzwang","Discovered check"],e:"That is checkmate, and the game ends. Stalemate is when the side to move has no legal move but is not in check."},
 {q:"One piece attacks two enemy pieces at the same time. What is this tactic called?",
  o:["Fork","Pin","Skewer","Deflection"],e:"A fork. Knights are the classic forking piece because they attack in an unusual shape."},
 {q:"After 1.e4 e5 2.Nf3 Nc6, which third move for White creates the Italian Game?",
  o:["3.Bc4","3.Bb5","3.d4","3.Nc3"],e:"3.Bc4 is the Italian. 3.Bb5 is the Ruy Lopez, 3.d4 the Scotch, and 3.Nc3 the Four Knights setup."},
 {q:"In rook endgames, where does the rook usually belong relative to a passed pawn?",
  o:["Behind it, from either side","In front of it","Next to your king","On the back rank"],e:"Behind the passed pawn (the Tarrasch rule). The rook keeps its power as the pawn advances."},
 {q:"What does the Lucena position teach?",
  o:["How to win a rook and pawn endgame by building a bridge","How to draw a rook endgame from the sixth rank","How to mate with bishop and knight","How to win with two connected passed pawns"],e:"Lucena shows how to win with a rook and a pawn on the seventh by building a bridge. The Philidor position is the drawing method."},
 {q:"What is the opposition in a king and pawn ending?",
  o:["Kings face each other with one square between them and the opponent must move","Both kings stand side by side","One king blocks an enemy pawn","Kings trade off"],e:"Holding the opposition forces the enemy king to give way, which often decides pawn endings."}
];
const STYLE = [
 {q:"Which game would you rather win?",o:[["A wild attack with sacrifices","A"],["A combination that wins material","T"],["A slow squeeze in a better endgame","P"],["A tough defence that turns into a win","D"]]},
 {q:"An opponent offers you a free pawn, but taking it hands them the initiative. What do you do?",o:[["Decline and keep playing for activity","A"],["Calculate it to the end, then decide","T"],["Take it, since a pawn is a pawn","P"],["Take it and plan to defend","D"]]},
 {q:"Which opening sounds most like you?",o:[["Sharp gambits, such as the King's Gambit","A"],["Open positions with lots of tactics","T"],["Solid structure, such as the Queen's Gambit","P"],["Reliable setups, such as the Caro-Kann","D"]]},
 {q:"The position is equal and nothing is happening. You...",o:[["Create threats against the king","A"],["Look for a tactic to shake things up","T"],["Improve your worst piece","P"],["Trade pieces and keep it safe","D"]]},
 {q:"Which kind of study do you enjoy most?",o:[["Famous attacking games","A"],["Puzzles","T"],["Endgames and pawn structures","P"],["Defensive technique and prophylaxis","D"]]},
 {q:"You are low on time. What do you do?",o:[["Throw everything at their king","A"],["Look for one forcing tactic","T"],["Stick to the plan and play simple moves","P"],["Play the safest moves available","D"]]}
];
const STYLES = {
 A:{n:"Attacker",f:"Mikhail Tal and Paul Morphy",t:"You play for the initiative and the enemy king. You will give up material for activity, and you are happiest when the position is on fire. Work on knowing when an attack is sound and when to simplify."},
 T:{n:"Tactician",f:"Garry Kasparov and Alexander Alekhine",t:"You see combinations others miss and thrive in open, concrete positions. Calculation is your edge. Work on plans for quiet positions so you do not depend on a tactic appearing."},
 P:{n:"Positional player",f:"Anatoly Karpov and Jose Raul Capablanca",t:"You value structure, space and long-term advantages, and you are comfortable in endgames. Work on tactics and initiative so you can strike when the position calls for it."},
 D:{n:"Defender",f:"Tigran Petrosian and Ulf Andersson",t:"You are patient and hard to beat. You absorb pressure, trade the dangerous pieces, and counter-attack when the opponent overreaches. Work on taking the initiative before it is handed to you."}
};
const BANDS = [["Beginner","400 to 800"],["Beginner","800 to 1000"],["Improving player","1000 to 1200"],["Club player","1200 to 1500"],["Strong club player","1500 to 1800"],["Advanced","1800 to 2000"],["Expert","2000 and above"]];

const app = document.getElementById("app"), strip = document.getElementById("strip");
let i, score, tally;
const shuffle = a => { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

function start() {
  i = 0; score = 0; tally = {A:0,T:0,P:0,D:0};
  // interleave: level, style, level, style...
  window.order = LEVEL.flatMap((l, k) => [{kind:"level", d:l}, {kind:"style", d:STYLE[k]}]);
  show();
}
function drawStrip() {
  strip.replaceChildren(...window.order.map((_, k) => el("li", {className: k < i ? "done" : k === i ? "now" : ""})));
}
function show() {
  drawStrip();
  if (i >= window.order.length) return result();
  const {kind, d} = window.order[i];
  const h = el("h2", {tabIndex: -1}, d.q), box = el("div", {className: "opts"});
  const opts = kind === "level" ? shuffle(d.o.map((t, k) => [t, k === 0])) : shuffle(d.o);
  const next = () => { i++; show(); };
  opts.forEach(([t, v]) => {
    const b = el("button", {type: "button"}, t);
    b.onclick = () => {
      if (kind === "style") { tally[v]++; return next(); }
      if (v) score++;
      [...box.children].forEach((c, k) => { c.disabled = true; if (opts[k][1]) c.classList.add("ok"); });
      if (!v) b.classList.add("bad");
      app.append(el("p", {className: "note"}, (v ? "Correct. " : "Not quite. ") + d.e));
      const go = el("button", {type: "button", className: "primary"}, i === window.order.length - 1 ? "See my profile" : "Next question");
      go.onclick = next; app.append(go); go.focus();
    };
    box.append(b);
  });
  app.replaceChildren(h, box); h.focus();
}
function result() {
  const ranked = Object.entries(tally).sort((a, b) => b[1] - a[1]);
  const [main, second] = ranked, st = STYLES[main[0]], band = BANDS[score];
  const blend = second[1] >= main[1] - 1 && second[1] > 0 ? ` with a streak of ${STYLES[second[0]].n.toLowerCase()}` : "";
  const bars = el("div", {className: "bars"}, ...ranked.map(([k, v]) =>
    el("div", {className: "bar"}, el("span", {}, STYLES[k].n), el("i", {style: `width:${(v / 6) * 100}%`}))));
  const again = el("button", {type: "button", className: "primary"}, "Retake the quiz");
  again.onclick = start;
  const top = el("div", {className: "res"},
    el("p", {className: "kicker"}, "Your playstyle"), el("p", {className: "big", tabIndex: -1}, st.n + blend), el("p", {}, st.t), el("p", {}, "Similar to: " + st.f + "."));
  const lvl = el("div", {className: "res"},
    el("p", {className: "kicker"}, `Your level (${score} of 6 correct)`), el("p", {className: "big"}, band[0]),
    el("p", {}, `Estimated rating: ${band[1]} Elo. Six questions give a rough estimate only, so treat it as a starting point.`));
  app.replaceChildren(top, bars, lvl, again);
  top.querySelector(".big").focus();
}
start();

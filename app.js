// Chess Profile: 6 level questions (scored) interleaved with 6 style questions (preference), drawn at random from larger pools.
const LEVEL = [ // t = difficulty tier (1 easy, 2 medium, 3 hard). The correct answer is always first in o.
 {t:1,q:"A king is attacked and cannot move away, block, or capture the attacker. What is this called?",o:["Checkmate","Stalemate","Zugzwang","Discovered check"],e:"That is checkmate, and the game ends. Stalemate is when the side to move has no legal move but is not in check."},
 {t:1,q:"One piece attacks two enemy pieces at the same time. What is this tactic called?",o:["Fork","Pin","Skewer","Deflection"],e:"A fork. Knights are the classic forking piece because they attack in an unusual shape."},
 {t:1,q:"Which piece can jump over other pieces?",o:["Knight","Bishop","Rook","Queen"],e:"Only the knight jumps over other pieces. The rook also moves in a special way when castling, but it does not jump during normal play."},
 {t:1,q:"Which special move moves the king and a rook in the same turn?",o:["Castling","En passant","Promotion","Fianchetto"],e:"Castling tucks the king away and brings a rook toward the centre."},
 {t:1,q:"In the usual point values, a rook is worth how many pawns?",o:["5","3","7","9"],e:"Pawn 1, knight and bishop 3, rook 5, queen 9. The values help you judge trades."},
 {t:2,q:"After 1.e4 e5 2.Nf3 Nc6, which third move for White creates the Italian Game?",o:["3.Bc4","3.Bb5","3.d4","3.Nc3"],e:"3.Bc4 is the Italian. 3.Bb5 is the Ruy Lopez, 3.d4 the Scotch, and 3.Nc3 the Four Knights setup."},
 {t:2,q:"A piece cannot safely move because a more valuable piece sits behind it on the same line. What is this called?",o:["A pin","A fork","A discovered attack","Overloading"],e:"That is a pin. If the piece behind is the king, the pinned piece cannot legally move."},
 {t:2,q:"What is a fianchetto?",o:["Moving the b- or g-pawn one square so a bishop can sit on the long diagonal","A pawn sacrifice in the opening","Trading both queens early","Castling on the queenside"],e:"A fianchetto develops a bishop to b2, g2, b7 or g7, aiming it along the long diagonal."},
 {t:2,q:"Which set of opening principles is the most widely taught?",o:["Control the centre, develop your pieces, and castle","Bring the queen out early to attack","Move the same piece many times","Push the edge pawns first"],e:"Fight for the centre, develop knights and bishops, and get your king safe by castling."},
 {t:2,q:"What is a back-rank mate?",o:["A rook or queen checks a king trapped behind its own pawns on the first rank","A mate delivered by two knights","A mate by a pawn on the seventh rank","Winning the opponent's last rook"],e:"The king's own pawns block its escape squares, so one check on the back rank can be mate. Making luft (a pawn move) prevents it."},
 {t:3,q:"In rook endgames, where does the rook usually belong relative to a passed pawn?",o:["Behind it, from either side","In front of it","Next to your king","On the back rank"],e:"Behind the passed pawn (the Tarrasch rule). The rook keeps its power as the pawn advances."},
 {t:3,q:"What does the Lucena position teach?",o:["How to win a rook and pawn endgame by building a bridge","How to draw a rook endgame from the sixth rank","How to mate with bishop and knight","How to win with two connected passed pawns"],e:"Lucena shows how to win with a rook and a pawn on the seventh by building a bridge. The Philidor position is the drawing method."},
 {t:3,q:"What is the opposition in a king and pawn ending?",o:["Kings face each other with one square between them and the opponent must move","Both kings stand side by side","One king blocks an enemy pawn","Kings trade off"],e:"Holding the opposition forces the enemy king to give way, which often decides pawn endings."},
 {t:3,q:"What is a zwischenzug?",o:["An in-between move, often a check or threat, played before the expected reply","Moving a pawn two squares on its first move","A move that offers a draw","Giving up the exchange for a positional advantage"],e:"A zwischenzug (intermediate move) changes the move order, so you cannot assume the obvious recapture is best."},
 {t:3,q:"What is a minority attack?",o:["Advancing a smaller group of pawns against a larger one to create weaknesses","Attacking with fewer pieces than the opponent","A sacrifice that leaves you with fewer pieces","Attacking the weakest pawn with the king"],e:"It is common in Queen's Gambit structures, where White pushes the b-pawn against Black's queenside majority."},
 {t:3,q:"In chess strategy, what is prophylaxis?",o:["Preventing the opponent's plan or threat before it happens","Attacking the enemy king with all your pieces","Trading queens to reach an endgame","Sacrificing a pawn for development"],e:"Prophylaxis means asking what your opponent wants to do and stopping it, a hallmark of players like Karpov and Petrosian."}
];
const STYLE = [
 {q:"Which game would you rather win?",o:[["A wild attack with sacrifices","A"],["A combination that wins material","T"],["A slow squeeze in a better endgame","P"],["A tough defence that turns into a win","D"]]},
 {q:"An opponent offers you a free pawn, but taking it hands them the initiative. What do you do?",o:[["Decline and keep playing for activity","A"],["Calculate it to the end, then decide","T"],["Take it, since a pawn is a pawn","P"],["Take it and plan to defend","D"]]},
 {q:"Which opening sounds most like you?",o:[["Sharp gambits, such as the King's Gambit","A"],["Open positions with lots of tactics","T"],["Solid structure, such as the Queen's Gambit","P"],["Reliable setups, such as the Caro-Kann","D"]]},
 {q:"The position is equal and nothing is happening. You...",o:[["Create threats against the king","A"],["Look for a tactic to shake things up","T"],["Improve your worst piece","P"],["Trade pieces and keep it safe","D"]]},
 {q:"Which kind of study do you enjoy most?",o:[["Famous attacking games","A"],["Puzzles","T"],["Endgames and pawn structures","P"],["Defensive technique and prophylaxis","D"]]},
 {q:"You are low on time. What do you do?",o:[["Throw everything at their king","A"],["Look for one forcing tactic","T"],["Stick to the plan and play simple moves","P"],["Play the safest moves available","D"]]},
 {q:"Your opponent plays a quiet, solid opening. How do you feel?",o:[["Restless, I will try to complicate things","A"],["Fine, tactics will appear later","T"],["Happy, I like a long manoeuvring game","P"],["Comfortable, I can wait for mistakes","D"]]},
 {q:"You win material early. What next?",o:[["Go straight for the king","A"],["Look for a clean knockout","T"],["Trade pieces down to a simple win","P"],["Make everything safe first","D"]]},
 {q:"Opposite-side castling means a pawn storm race. How does that sound?",o:[["Exciting, I would start the race","A"],["Full of tactics, so I like it","T"],["Too risky, I prefer balance","P"],["Dangerous, I would stay solid","D"]]},
 {q:"Which compliment would you like most after a game?",o:[["Fearless","A"],["Sharp-eyed","T"],["Deep understanding","P"],["Unbreakable","D"]]},
 {q:"You are in a worse position. What is your plan?",o:[["Create counterplay with an attack","A"],["Search for a trap","T"],["Reorganise and improve slowly","P"],["Dig in and make them prove it","D"]]},
 {q:"You see a piece sacrifice you cannot fully calculate. You...",o:[["Play it, the attack will come","A"],["Calculate more, I want certainty","T"],["Skip it and trust my structure","P"],["Skip it, it is too risky","D"]]}
];
// Board puzzles (verified with a chess engine library). White to move. m = accepted moves (from+to squares, best first), s = answer shown.
const PUZZLES = [
 {"t":1,"fen":"6k1/5ppp/8/8/8/8/5PPP/3R2K1","q":"White to move. Find checkmate in one move.","m":["d1d8"],"s":"Rd8","e":"Rd8 is checkmate. The king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"6rk/6pp/8/6N1/8/8/8/6K1","q":"White to move. Find checkmate in one move.","m":["g5f7"],"s":"Nf7","e":"Nf7 is checkmate. The king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"6k1/8/6K1/8/8/8/8/R7","q":"White to move. Find checkmate in one move.","m":["a1a8"],"s":"Ra8","e":"Ra8 is checkmate. The king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR","q":"White to move. Find checkmate in one move.","m":["h5f7"],"s":"Qxf7","e":"Qxf7 is checkmate. The king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"k7/8/1K6/8/8/8/8/7R","q":"White to move. Find checkmate in one move.","m":["h1h8"],"s":"Rh8","e":"Rh8 is checkmate. The king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"6k1/5ppp/8/8/8/8/8/Q3K3","q":"White to move. Find checkmate in one move.","m":["a1a8"],"s":"Qa8","e":"Qa8 is checkmate. The king has no safe square and nothing can block or capture."},
 {"t":2,"fen":"r3k3/8/4N3/8/8/8/8/4K3","q":"White to move. Find the move that wins material by force.","m":["e6c7"],"s":"Nc7","e":"Nc7 attacks the king and another piece at once, so White wins material."},
 {"t":2,"fen":"4k3/8/8/1q3N2/8/8/8/4K3","q":"White to move. Find the move that wins material by force.","m":["f5d6"],"s":"Nd6","e":"Nd6 attacks the king and another piece at once, so White wins material."},
 {"t":2,"fen":"7k/8/8/8/8/8/R7/1R4K1","q":"White to move. Find a move that forces checkmate in two.","m":["a2a7","b1b7"],"s":"Ra7","e":"Ra7 forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"r5k1/5ppp/8/8/8/8/1Q3PPP/1R4K1","q":"White to move. Find a move that forces checkmate in two.","m":["b2b8"],"s":"Qb8","e":"Qb8 forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"5r1k/6pp/7N/8/8/8/Q7/7K","q":"White to move. Find a move that forces checkmate in two.","m":["a2g8"],"s":"Qg8","e":"Qg8 forces checkmate on the next move, whatever Black replies."}
];
const STYLES = {
 A:{n:"Attacker",f:"Mikhail Tal and Paul Morphy",g:"♛︎",t:"You play for the initiative and the enemy king. You will give up material for activity, and you are happiest when the position is on fire. Work on knowing when an attack is sound and when to simplify."},
 T:{n:"Tactician",f:"Garry Kasparov and Alexander Alekhine",g:"♞︎",t:"You see combinations others miss and thrive in open, concrete positions. Calculation is your edge. Work on plans for quiet positions so you do not depend on a tactic appearing."},
 P:{n:"Positional player",f:"Anatoly Karpov and Jose Raul Capablanca",g:"♝︎",t:"You value structure, space and long-term advantages, and you are comfortable in endgames. Work on tactics and initiative so you can strike when the position calls for it."},
 D:{n:"Defender",f:"Tigran Petrosian and Ulf Andersson",g:"♜︎",t:"You are patient and hard to beat. You absorb pressure, trade the dangerous pieces, and counter-attack when the opponent overreaches. Work on taking the initiative before it is handed to you."}
};
const BANDS = [["Beginner","400 to 800"],["Beginner","800 to 1000"],["Improving player","1000 to 1200"],["Club player","1200 to 1500"],["Strong club player","1500 to 1800"],["Advanced","1800 to 2000"],["Expert","2000 and above"]];

const app = document.getElementById("app"), strip = document.getElementById("strip");
let menuBtn;
let i, score, tally, pz, pi, ps;
const shuffle = a => { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

const GLYPH = {k:"\u265A",q:"\u265B",r:"\u265C",b:"\u265D",n:"\u265E",p:"\u265F"};
const PN = {k:"king",q:"queen",r:"rook",b:"bishop",n:"knight",p:"pawn"};
function boardEl(fen, onSquare) {
  const files = "abcdefgh", sq = [];
  fen.split("/").forEach((row, y) => {
    let x = 0;
    for (const c of row) {
      const n = /\d/.test(c) ? +c : 0;
      for (let k = 0; k < (n || 1); k++) {
        const p = n ? "" : c, name = files[x] + (8 - y);
        const b = el("button", {type: "button", className: "sq " + ((x + y) % 2 ? "d" : "l") + (p ? (p === p.toUpperCase() ? " w" : " b") : ""),
          textContent: p ? GLYPH[p.toLowerCase()] + "\uFE0E" : "", ariaLabel: p ? `${name} ${p === p.toUpperCase() ? "white" : "black"} ${PN[p.toLowerCase()]}` : name});
        b.dataset.sq = name; b.dataset.p = p; b.onclick = () => onSquare(b);
        sq.push(b); x++;
      }
    }
  });
  return el("div", {className: "board", role: "group", ariaLabel: "Chess board, White at the bottom"}, ...sq);
}
// Play a puzzle by tapping a piece, then its destination. done(true) only if solved on the first try.
function movePuzzle(head, d, label, done) {
  let sel = null, missed = false, over = false;
  const h = el("h2", {tabIndex: -1}, d.q);
  const hint = el("p", {className: "kicker"}, "Tap a piece, then tap where it goes.");
  const status = el("p", {className: "note", hidden: true, role: "status"});
  const actions = el("div", {className: "actions"});
  const pick = b => { if (sel) sel.classList.remove("sel"); sel = b; if (b) b.classList.add("sel"); };
  const say = t => { status.hidden = false; status.textContent = t; };
  const sqr = n => board.querySelector(`[data-sq="${n}"]`);
  const move = uci => {
    const a = sqr(uci.slice(0, 2)), z = sqr(uci.slice(2, 4));
    z.textContent = a.textContent; z.dataset.p = a.dataset.p; z.classList.remove("b"); z.classList.add("w");
    a.textContent = ""; a.dataset.p = ""; a.classList.remove("w"); pick(null); a.classList.add("last"); z.classList.add("last");
  };
  const end = (ok, text) => {
    over = true; board.querySelectorAll("button").forEach(b => b.disabled = true); say(text);
    const go = el("button", {type: "button", className: "primary"}, label); go.onclick = () => done(ok);
    actions.replaceChildren(go); go.focus();
  };
  const board = boardEl(d.fen, b => {
    if (over) return;
    const p = b.dataset.p, mine = p !== "" && p === p.toUpperCase();
    if (!sel) { if (mine) pick(b); return; }
    if (b === sel) return pick(null);
    if (mine) return pick(b);
    const uci = sel.dataset.sq + b.dataset.sq;
    if (d.m.includes(uci)) { move(uci); return end(!missed, "Correct. " + d.e); }
    missed = true; pick(null); say("Not the best move. Try again.");
    if (!actions.children.length) {
      const ans = el("button", {type: "button"}, "Show answer");
      ans.onclick = () => { move(d.m[0]); end(false, `The answer was ${d.s}. ` + d.e); };
      actions.append(ans);
    }
  });
  app.replaceChildren(...head, h, hint, board, status, actions); h.focus();
}
function start() {
  strip.hidden = false; menuBtn.hidden = false;
  i = 0; score = 0; tally = {A:0,T:0,P:0,D:0};
  // interleave: level, style, level, style...
  // New random set each time: 1 board puzzle and 1 knowledge question per tier (easy to hard) and 6 style questions, interleaved.
  const levels = [1, 2, 3].flatMap(t => shuffle([shuffle(PUZZLES.filter(q => q.t === t))[0], shuffle(LEVEL.filter(q => q.t === t))[0]]));
  const styles = shuffle(STYLE).slice(0, 6);
  window.order = levels.flatMap((l, k) => [{kind:"level", d:l}, {kind:"style", d:styles[k]}]);
  show();
}
function drawStrip() {
  strip.replaceChildren(...window.order.map((_, k) => el("li", {className: k < i ? "done" : k === i ? "now" : "", textContent: k === i ? "♞︎" : ""})));
}
function show() {
  drawStrip();
  if (i >= window.order.length) return result();
  const {kind, d} = window.order[i];
  if (d.fen) return movePuzzle([], d, i === window.order.length - 1 ? "See my profile" : "Next question", ok => { if (ok) score++; i++; show(); });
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
    el("p", {className: "kicker"}, "Your playstyle"), el("div", {className: "row"}, el("span", {className: "tile"}, st.g), el("p", {className: "big", tabIndex: -1}, st.n + blend)), el("p", {}, st.t), el("p", {}, "Similar to: " + st.f + "."));
  const lvl = el("div", {className: "res"},
    el("p", {className: "kicker"}, `Your level (${score} of 6 correct)`), el("p", {className: "big"}, band[0]),
    el("p", {}, `Estimated rating: ${band[1]} Elo. Six questions give a rough estimate only, so treat it as a starting point.`));
  app.replaceChildren(top, bars, lvl, again);
  top.querySelector(".big").focus();
}
function home() {
  strip.hidden = true; menuBtn.hidden = true;
  const opt = (title, sub, fn) => { const b = el("button", {type: "button"}, el("strong", {}, title), el("span", {}, sub)); b.onclick = fn; return b; };
  const h = el("h2", {tabIndex: -1}, "What do you want to do?");
  app.replaceChildren(h, el("div", {className: "opts"},
    opt("Find my playstyle and level", "12 questions, including board puzzles", start),
    opt("Play puzzles", "Find the best move in checkmate and tactics positions", puzzles)));
  h.focus();
}
function puzzles() {
  strip.hidden = true; menuBtn.hidden = false;
  pz = shuffle(PUZZLES); pi = 0; ps = 0; puzzle();
}
function puzzle() {
  if (pi >= pz.length) return puzzleDone();
  const meta = el("p", {className: "kicker"}, `Puzzle ${pi + 1} of ${pz.length}. Solved: ${ps}`);
  movePuzzle([meta], pz[pi], pi === pz.length - 1 ? "See my score" : "Next puzzle", ok => { if (ok) ps++; pi++; puzzle(); });
}
function puzzleDone() {
  const again = el("button", {type: "button", className: "primary"}, "Play again"), back = el("button", {type: "button"}, "Back to menu");
  again.onclick = puzzles; back.onclick = home;
  const msg = ps === pz.length ? "A perfect score." : ps >= pz.length / 2 ? "Solid tactics. Play again to catch the rest." : "Keep practising. Each puzzle explains the idea.";
  const big = el("p", {className: "big", tabIndex: -1}, `${ps} of ${pz.length} solved`);
  app.replaceChildren(el("p", {className: "kicker"}, "Puzzle set complete"), big, el("p", {}, msg), el("div", {className: "actions"}, again, back));
  big.focus();
}

menuBtn = el("button", {type: "button", className: "menu-btn", textContent: "Menu", hidden: true});
menuBtn.onclick = home;
document.querySelector("header").append(menuBtn);
home();

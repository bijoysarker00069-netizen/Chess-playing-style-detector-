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
 {"t":3,"fen":"5r1k/6pp/7N/8/8/8/Q7/7K","q":"White to move. Find a move that forces checkmate in two.","m":["a2g8"],"s":"Qg8","e":"Qg8 forces checkmate on the next move, whatever Black replies."},
 {"t":1,"fen":"2k5/1ppp4/8/1Q6/7p/8/8/4K1R1","q":"White to move. Find checkmate in one move.","m":["g1g8"],"s":"Rg8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"k7/pp6/8/6RP/2KQ4/8/8/8","q":"White to move. Find checkmate in one move.","m":["g5g8","d4h8","d4d8"],"s":"Rg8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"2k1K3/Qppp4/8/N7/8/8/8/8","q":"White to move. Find checkmate in one move.","m":["a7a8","a7b7"],"s":"Qa8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"2K5/1r3Q2/7R/8/p3n1k1/8/5R2/8","q":"White to move. Find checkmate in one move.","m":["f7f4"],"s":"Qf4","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"1k6/ppp5/8/8/8/1RQ1N3/7K/8","q":"White to move. Find checkmate in one move.","m":["c3h8"],"s":"Qh8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"5k1N/4ppp1/8/p7/5K2/2Q5/6R1/8","q":"White to move. Find checkmate in one move.","m":["c3c8"],"s":"Qc8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"1k6/pppQ4/8/8/6R1/3R4/b7/3K4","q":"White to move. Find checkmate in one move.","m":["d7e8","d7d8"],"s":"Qe8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"k7/p1K1R3/8/8/R3p3/3R4/8/8","q":"White to move. Find checkmate in one move.","m":["e7e8","d3d8"],"s":"Re8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"5k2/3Qppp1/8/6p1/6n1/R7/1K5P/8","q":"White to move. Find checkmate in one move.","m":["d7d8","d7c8","a3a8"],"s":"Qd8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"2k5/1ppp4/5Q1K/8/8/5Q1B/8/8","q":"White to move. Find checkmate in one move.","m":["f6h8","f6f8"],"s":"Qh8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"1k6/pppQ4/8/4b2p/8/8/1R1B4/3K4","q":"White to move. Find checkmate in one move.","m":["d7e8","d7d8"],"s":"Qe8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"6k1/K4ppp/8/2R5/8/3p1Qb1/1P6/8","q":"White to move. Find checkmate in one move.","m":["c5c8"],"s":"Rc8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"2k5/1p1p4/8/Q2K4/5R2/3P4/8/8","q":"White to move. Find checkmate in one move.","m":["f4f8"],"s":"Rf8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"1k6/1pp1R3/1P6/5K2/8/8/2Q5/8","q":"White to move. Find checkmate in one move.","m":["e7e8"],"s":"Re8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"5k2/3Rppp1/8/8/8/K7/7R/6Q1","q":"White to move. Find checkmate in one move.","m":["d7d8","h2h8"],"s":"Rd8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"6k1/2Q2ppp/8/2n4K/8/8/8/8","q":"White to move. Find checkmate in one move.","m":["c7d8","c7c8","c7b8"],"s":"Qd8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"2k3B1/KNp5/2R1b3/8/8/8/8/8","q":"White to move. Find checkmate in one move.","m":["g8e6"],"s":"Bxe6","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"3r2k1/5RpR/8/8/8/Q4K2/7p/8","q":"White to move. Find checkmate in one move.","m":["f7g7"],"s":"Rfxg7","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"7k/6R1/4p3/6p1/8/3Q4/8/7K","q":"White to move. Find checkmate in one move.","m":["d3h7"],"s":"Qh7","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"8/8/3R4/4b3/R5p1/8/R7/2K4k","q":"White to move. Find checkmate in one move.","m":["d6d1"],"s":"Rd1","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"K4k2/4ppp1/3Q4/8/4R3/4P3/8/8","q":"White to move. Find checkmate in one move.","m":["d6d8","d6b8"],"s":"Qd8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"2k4K/1ppp4/8/8/2q1Q3/3Q4/3N4/8","q":"White to move. Find checkmate in one move.","m":["e4e8"],"s":"Qe8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"1k6/ppp5/3R4/1B6/4Q3/8/5p1K/8","q":"White to move. Find checkmate in one move.","m":["d6d8","e4e8"],"s":"Rd8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"6k1/1Q3ppp/8/8/8/7K/8/8","q":"White to move. Find checkmate in one move.","m":["b7c8","b7b8","b7a8"],"s":"Qc8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"5k2/1Q2ppp1/8/8/QK3b2/8/8/5n2","q":"White to move. Find checkmate in one move.","m":["b7c8"],"s":"Qc8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"4Qq1k/q6p/3r4/7R/8/8/6K1/5R2","q":"White to move. Find checkmate in one move.","m":["e8f8"],"s":"Qxf8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"N2K3k/4Qppp/5Pq1/8/8/7p/8/8","q":"White to move. Find checkmate in one move.","m":["e7f8","e7e8"],"s":"Qf8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"2k5/1ppp3Q/8/5K2/1n6/6p1/4N3/8","q":"White to move. Find checkmate in one move.","m":["h7h8","h7g8"],"s":"Qh8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"1k6/ppp1QN2/8/5p2/2P5/8/3K4/8","q":"White to move. Find checkmate in one move.","m":["e7f8","e7e8","e7d8"],"s":"Qf8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"7k/5Rpp/8/1Q6/2p5/8/8/1K6","q":"White to move. Find checkmate in one move.","m":["f7f8","b5e8","b5b8"],"s":"Rf8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"4k3/7R/5p2/2R5/8/8/3K4/7n","q":"White to move. Find checkmate in one move.","m":["c5c8"],"s":"Rc8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"6Q1/8/8/8/7k/5p2/1K2BN2/5q2","q":"White to move. Find checkmate in one move.","m":["g8g4"],"s":"Qg4","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"7k/2R4p/8/5QK1/8/2p5/b3pR2/8","q":"White to move. Find checkmate in one move.","m":["f5h7"],"s":"Qxh7","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"Q7/6K1/8/1n3k2/2R5/6R1/1p6/8","q":"White to move. Find checkmate in one move.","m":["a8d5","a8e4"],"s":"Qd5","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"4k3/7R/5n1b/7P/RK6/8/8/8","q":"White to move. Find checkmate in one move.","m":["a4a8"],"s":"Ra8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":1,"fen":"6k1/3Q1ppp/8/8/3Q3p/7n/4b1K1/8","q":"White to move. Find checkmate in one move.","m":["d7e8","d7d8","d7c8"],"s":"Qe8","e":"That move is checkmate: the king has no safe square and nothing can block or capture."},
 {"t":2,"fen":"5k2/4ppp1/1q6/4q3/8/7K/1B6/2R2R2","q":"White to move. Find a move that forces checkmate in two.","m":["c1c8"],"s":"Rc8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"2k5/1p1p4/8/1Q6/8/R3R3/8/6K1","q":"White to move. Find a move that forces checkmate in two.","m":["b5c5","b5c4","e3e8","a3a8"],"s":"Qc5","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"2k5/Kpppq3/8/3Q4/8/5n2/6p1/8","q":"White to move. Find a move that forces checkmate in two.","m":["d5b7"],"s":"Qxb7","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"7k/4K1pp/p7/1b6/3P4/8/2n3Q1/4R3","q":"White to move. Find a move that forces checkmate in two.","m":["g2a8"],"s":"Qa8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"k4K2/ppr5/4Q3/5p2/8/8/6pR/3Q4","q":"White to move. Find a move that forces checkmate in two.","m":["e6e8","d1d8"],"s":"Qe8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"1q4k1/5ppp/5p1p/8/2Q4K/8/2R5/8","q":"White to move. Find a move that forces checkmate in two.","m":["c4c8"],"s":"Qc8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"k7/pp2n3/1Q6/2K5/8/8/6P1/6R1","q":"White to move. Find a move that forces checkmate in two.","m":["b6d8"],"s":"Qd8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"7k/1b3Qpp/8/4K3/8/5r2/8/8","q":"White to move. Find a move that forces checkmate in two.","m":["f7e8"],"s":"Qe8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"7k/3K1npp/8/p5R1/8/8/8/1R6","q":"White to move. Find a move that forces checkmate in two.","m":["b1b8"],"s":"Rb8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"5k2/4ppp1/4n1p1/K7/7n/1Q6/8/8","q":"White to move. Find a move that forces checkmate in two.","m":["b3b8"],"s":"Qb8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"7k/6pp/R1Pr4/n7/5p2/8/K6R/8","q":"White to move. Find a move that forces checkmate in two.","m":["a6a8"],"s":"Ra8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"k2K3R/pp6/8/8/8/b3p3/8/6N1","q":"White to move. Find a move that forces checkmate in two.","m":["d8d7","d8c7"],"s":"Kd7","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"6k1/3R1ppp/8/q7/1QR5/8/b2K4/8","q":"White to move. Find a move that forces checkmate in two.","m":["c4c8"],"s":"Rc8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"1k6/ppp5/8/1b6/2n5/8/8/3K2R1","q":"White to move. Find a move that forces checkmate in two.","m":["g1g8"],"s":"Rg8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"2k5/1ppp4/7b/6R1/1K4N1/7N/8/8","q":"White to move. Find a move that forces checkmate in two.","m":["g5g8"],"s":"Rg8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"B6k/1R2K1pp/8/1P6/8/7q/8/7r","q":"White to move. Find a move that forces checkmate in two.","m":["b7b8"],"s":"Rb8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"k7/pp3R2/2b5/7P/4p1R1/8/8/K7","q":"White to move. Find a move that forces checkmate in two.","m":["f7f8","g4g8"],"s":"Rf8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"1k6/ppp2K2/3r3R/7R/2n5/4n3/8/8","q":"White to move. Find a move that forces checkmate in two.","m":["h6h8"],"s":"Rh8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"k7/p7/8/2N1K3/5R2/8/3r4/3R4","q":"White to move. Find a move that forces checkmate in two.","m":["f4f8"],"s":"Rf8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"7k/6p1/4q3/5Q2/8/8/1K2P1Q1/8","q":"White to move. Find a move that forces checkmate in two.","m":["f5f8","g2a8","g2h2","g2h1"],"s":"Qf8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"2k5/1ppp1r2/7R/8/8/8/1R5K/8","q":"White to move. Find a move that forces checkmate in two.","m":["h6h8"],"s":"Rh8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"7k/6pp/8/8/8/b2K4/8/2R2B2","q":"White to move. Find a move that forces checkmate in two.","m":["c1c8"],"s":"Rc8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"2k5/1ppp4/7R/p1b5/8/8/Q7/5K2","q":"White to move. Find a move that forces checkmate in two.","m":["h6h8","a2g8"],"s":"Rh8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"k7/p5R1/8/3K4/5R2/8/2r3r1/r1R5","q":"White to move. Find a move that forces checkmate in two.","m":["f4f8"],"s":"Rf8","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"5k2/1Q6/8/1p4K1/7n/8/2P3n1/4R3","q":"White to move. Find a move that forces checkmate in two.","m":["g5f6"],"s":"Kf6","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"7k/6pp/5K2/3N4/3Q4/8/8/8","q":"White to move. Find a move that forces checkmate in two.","m":["f6f7"],"s":"Kf7","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"1n5k/2p3pp/8/8/8/8/B5Q1/5K2","q":"White to move. Find a move that forces checkmate in two.","m":["g2d5"],"s":"Qd5","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"3K1k2/4pbp1/7P/8/8/8/4pR2/8","q":"White to move. Find a move that forces checkmate in two.","m":["h6h7"],"s":"h7","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"7k/6pp/R4KR1/8/1R6/8/6p1/8","q":"White to move. Find a move that forces checkmate in two.","m":["g6g7"],"s":"Rxg7","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"2nk4/8/6Q1/5pP1/3pQ3/8/8/K7","q":"White to move. Find a move that forces checkmate in two.","m":["e4c6"],"s":"Qec6","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"4K2k/6pp/1R5B/8/8/4R3/8/8","q":"White to move. Find a move that forces checkmate in two.","m":["e8f7","b6b8"],"s":"Kf7","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"7k/2QK3p/8/5B2/8/8/2Q3q1/8","q":"White to move. Find a move that forces checkmate in two.","m":["c2g2"],"s":"Qxg2","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"k2K4/pp6/8/8/8/5R2/1Q3R2/8","q":"White to move. Find a move that forces checkmate in two.","m":["d8c7"],"s":"Kc7","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"k7/3b4/8/6p1/3R4/8/7K/2N2Q2","q":"White to move. Find a move that forces checkmate in two.","m":["d4d7"],"s":"Rxd7","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"5K1k/6pp/1p6/8/8/8/6qQ/8","q":"White to move. Find a move that forces checkmate in two.","m":["h2g2"],"s":"Qxg2","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"k7/p7/6n1/1Q6/B4K2/8/1Q6/8","q":"White to move. Find a move that forces checkmate in two.","m":["f4g5","f4e4","f4g3","f4e3"],"s":"Kg5","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"1Q4nk/6pp/8/8/7n/K5R1/8/1b1B4","q":"White to move. Find a move that forces checkmate in two.","m":["d1b3"],"s":"Bb3","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"2k5/1p1p4/3R4/1K6/2b5/R7/8/4Q3","q":"White to move. Find a move that forces checkmate in two.","m":["b5b6"],"s":"Kb6","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"7Q/8/1p6/8/8/7q/k1B5/6QK","q":"White to move. Find a move that forces checkmate in two.","m":["h8h3"],"s":"Qxh3","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"2k5/1pp5/1p2p3/3pK3/8/5R2/R7/8","q":"White to move. Find a move that forces checkmate in two.","m":["f3f7"],"s":"Rf7","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"k7/p7/8/8/8/7p/Q4RR1/3K4","q":"White to move. Find a move that forces checkmate in two.","m":["g2g7","f2f7","f2b2"],"s":"Rg7","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"b4K1k/6pp/p7/8/8/1R6/5Q2/8","q":"White to move. Find a move that forces checkmate in two.","m":["f2f7","f2d4","f2g3","f2b2"],"s":"Qf7","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"5K1k/6pp/1R5p/5p2/8/8/p7/5N2","q":"White to move. Find a move that forces checkmate in two.","m":["f8f7","b6b8"],"s":"Kf7","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":3,"fen":"2k5/2ppK3/8/8/8/2Q5/R7/4N3","q":"White to move. Find a move that forces checkmate in two.","m":["a2a7"],"s":"Ra7","e":"That move forces checkmate on the next move, whatever Black replies."},
 {"t":2,"fen":"8/6p1/1n6/3k3r/8/2b5/8/1R1K4","q":"White to move. Find the move that wins material by force.","m":["b1b5"],"s":"Rb5","e":"That move wins material by force: after Black's best reply, White comes out ahead."},
 {"t":2,"fen":"8/4K3/1R6/3P1b2/8/2k5/2q5/8","q":"White to move. Find the move that wins material by force.","m":["b6c6"],"s":"Rc6","e":"That move wins material by force: after Black's best reply, White comes out ahead."},
 {"t":2,"fen":"8/8/1r6/5Pr1/k7/8/8/K6Q","q":"White to move. Find the move that wins material by force.","m":["h1h4"],"s":"Qh4","e":"That move wins material by force: after Black's best reply, White comes out ahead."},
 {"t":2,"fen":"6n1/4k3/8/3b1K2/5Q2/8/8/1N6","q":"White to move. Find the move that wins material by force.","m":["f4e5"],"s":"Qe5","e":"That move wins material by force: after Black's best reply, White comes out ahead."},
 {"t":2,"fen":"4N3/8/4q3/1k6/8/8/2b5/5K2","q":"White to move. Find the move that wins material by force.","m":["e8c7"],"s":"Nc7","e":"That move wins material by force: after Black's best reply, White comes out ahead."},
 {"t":2,"fen":"B7/3p1n2/6p1/8/4R3/7k/1K4b1/5N2","q":"White to move. Find the move that wins material by force.","m":["e4e3"],"s":"Re3","e":"That move wins material by force: after Black's best reply, White comes out ahead."},
 {"t":2,"fen":"6RR/2K5/3r4/8/4B3/1r2p3/1p6/k7","q":"White to move. Find the move that wins material by force.","m":["g8a8"],"s":"Ra8","e":"That move wins material by force: after Black's best reply, White comes out ahead."},
 {"t":2,"fen":"1k3n2/7p/8/4n2N/q7/8/8/3R2K1","q":"White to move. Find the move that wins material by force.","m":["d1d8"],"s":"Rd8","e":"That move wins material by force: after Black's best reply, White comes out ahead."},
 {"t":2,"fen":"K7/8/8/6R1/1r4N1/3k2q1/n7/8","q":"White to move. Find the move that wins material by force.","m":["g4e5"],"s":"Ne5","e":"That move wins material by force: after Black's best reply, White comes out ahead."},
 {"t":2,"fen":"8/2q5/8/4k3/nK5p/8/5Q2/8","q":"White to move. Find the move that wins material by force.","m":["f2h2"],"s":"Qh2","e":"That move wins material by force: after Black's best reply, White comes out ahead."},
 {"t":2,"fen":"3k2q1/8/8/8/8/5K2/Rp6/8","q":"White to move. Find the move that wins material by force.","m":["a2a8"],"s":"Ra8","e":"That move wins material by force: after Black's best reply, White comes out ahead."}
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
    opt("Play puzzles", "Rounds of 10 puzzles, from easy to hard", puzzles)));
  h.focus();
}
function puzzles() {
  strip.hidden = true; menuBtn.hidden = false;
  const tier = t => shuffle(PUZZLES.filter(p => p.t === t)); // a round: 4 easy, 3 medium, 3 hard
  pz = [...tier(1).slice(0, 4), ...tier(2).slice(0, 3), ...tier(3).slice(0, 3)]; pi = 0; ps = 0; puzzle();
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

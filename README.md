# Chess Profile

A small web app that asks twelve questions about chess and estimates your **playstyle** and rough **level**.

- Six level questions (three board puzzles and three knowledge questions) estimate your level.
- Six preference questions place you as an Attacker, Tactician, Positional player or Defender.
- Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Modes

The home screen offers two modes: the playstyle and level quiz, and a separate puzzle trainer. Each round has 10 random puzzles (4 easy, 3 medium, 3 hard) with a score at the end.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Customise

All questions live at the top of `app.js`:

- `LEVEL`: the question pool. `t` is the difficulty tier (1 easy, 2 medium, 3 hard), and each quiz picks 2 per tier. The correct answer is always the first entry in `o`. Options are shuffled when shown.
- `PUZZLES`: board positions (FEN piece placement, White to move). Players tap a piece, then its destination. `m` lists the accepted moves as from+to squares (for example `d1d8`, best first) and `s` is the answer shown. Check new puzzles with a chess library such as `python-chess` before adding them.
- `STYLE`: the preference pool (6 are picked per quiz). Each option is `[text, style]` where style is `A`, `T`, `P` or `D`.
- `BANDS`: the level labels. The level estimate is rough, and adding harder questions makes it more reliable.

## Deploy with GitHub Pages

Push to GitHub, then go to **Settings → Pages**, choose the `main` branch and the root folder, and save.

## License

MIT

# Whack-a-Mole

A small frontend-only reaction game. Moles pop out of nine holes, and you score a point for each one you tap or click before the 30-second round ends. The game speeds up as the clock runs down.

## Features

- 3x3 hole grid with randomly appearing moles
- 30-second rounds with a live countdown
- Score, time left, and best score on screen
- Best score persists in localStorage between visits
- Mole appearance speeds up from about 900ms to 450ms as the round progresses
- The same hole never shows a mole twice in a row
- Hit feedback (bonk flash), "Play again" button, end-of-round message
- Works with mouse or touch; responsive layout for desktop and mobile

## How to play

1. Open `index.html` in any modern browser. No build step or server needed.
2. Click **Start game**.
3. Tap each mole the moment it pops up. One point per hit.
4. When time runs out, your score shows, and **Play again** starts a new round.

## Files

- `index.html` - page structure, scoreboard, grid container
- `styles.css` - grass theme, holes and mole artwork (pure CSS), responsive layout
- `script.js` - game loop, random hole picking, scoring, countdown, best-score storage

## Credits

Built as a daily practice project with AI assistance (Instinct).

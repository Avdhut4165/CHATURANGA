# CHATURANGA — Four Kingdoms. Two Alliances. One Crown.

A four-player, team-based, dice-driven strategy board game inspired by historical Indian Chaturanga and Chaturaji.
Local hot-seat play: four players share one device.

## Quick start

Requires Node.js 18 or newer.

```bash
npm install
npm run dev      # start the game at http://localhost:5173
npm test         # run all tests (engine, simulation, UI)
npm run build    # type-check and produce a production build in dist/
npm run preview  # serve the production build locally
```

## How to play

**Teams:** Yellow & Green (Team A) versus Black & Red (Team B). Allies sit in opposite corners. Play goes clockwise: Yellow → Black → Green → Red.

**Your turn:** roll two dice. Each die is one move, usable in either order; the same piece may move twice; you may skip a die. Dice are never rerolled automatically.

| Die | Piece you may move |
|---:|---|
| 2 | Boat (Nauka) |
| 3 | Horse (Ashva) |
| 4 | Elephant (Gaja) |
| 5 | Pawn (Pada) or King (Raja) |

**Movement**
- King: one square in any direction.
- Elephant: any distance horizontally or vertically; cannot jump.
- Horse: L-shape; jumps over pieces.
- Boat: exactly two squares diagonally; jumps the middle square.
- Pawn: one square toward the centre / opposite edge; captures diagonally forward. Directions: Yellow east, Black south, Green west, Red north.

**Capturing:** move onto an opponent. Allies can never capture each other or share a square. Points (Pawn 1, Boat 2, Horse 3, Elephant 4, King 5) are statistics only.

**Elimination:** capturing a King eliminates that player and removes all their pieces; their ally plays on. A team wins when both opposing Kings are captured.

**Promotion:** a pawn reaching its far edge becomes an Elephant, Horse or Boat its owner has lost (never a King). If nothing is lost it waits there, immobile, and is promoted as soon as a matching piece is captured.

**Controls:** press Space or click Roll Dice, click a glowing piece, click a highlighted destination. Skip buttons appear for unused dice. Escape closes dialogs. Squares are buttons, so Tab and Enter also work. Settings: sound effects and legal-move hints.

## Starting position (verified from the physical board)

Coordinates: files a–h left to right, ranks 1–8 top to bottom (rank 1 is the top row).

| Piece | Yellow | Black | Green | Red |
|---|---|---|---|---|
| King | a4 | e1 | h5 | d8 |
| Elephant | a3 | f1 | h6 | c8 |
| Horse | a2 | g1 | h7 | b8 |
| Boat | a1 | h1 | h8 | a8 |
| Pawns | b1 b2 b3 b4 | e2 f2 g2 h2 | g5 g6 g7 g8 | a7 b7 c7 d7 |

Each army fills a 2×4 home block and is the previous one rotated 90° clockwise. 

## Project structure

```
src/
  engine/            Pure TypeScript game rules — no React, no DOM
    initialPosition.ts   Verified start squares and territories
    board.ts             Board creation and piece counting
    pieces.ts            Players, teams, forward directions, turn order, piece info
    dice.ts              Four-outcome dice, dice-to-piece mapping
    movement.ts          Legal moves for every piece type
    captures.ts          Executing a move and capturing
    scoring.ts           Capture statistics
    elimination.ts       Removing an eliminated player's pieces
    promotion.ts         Promotion eligibility and waiting pawns
    turns.ts             Turn rotation (skips eliminated players)
    victory.ts           Team victory detection
    game.ts              createGame() and applyAction(): the single entry point
  hooks/useGame.ts   Connects the engine to React (selection, dice animation, sound)
  components/        UI: Game, GameBoard, BoardSquare, ChessPiece (SVG), PlayerPanel,
                     DicePanel, MoveHistory, GameResult, MainMenu, GameSetup,
                     RulesModal, Modal
  assets/logo.webp   Game logo (menu and in-game header)
  types/             Shared TypeScript types
  utils/             Coordinates, move text formatting, synthesised sound effects
tests/               Vitest: engine rules, 300-game random simulation, UI tests
```

## Architecture notes

- **The engine owns every rule.** The UI only calls `applyAction(state, action)` with one of four actions: `roll`, `move`, `skip`, `promote`. It returns either the new state or an error message, so illegal moves are rejected by the engine, not the interface.
- **State is immutable and serialisable**, and dice values are passed into the `roll` action rather than generated inside the engine. This makes the engine deterministic and testable, and ready for a future Node.js + Socket.IO server that rolls dice and validates actions authoritatively. No backend is included in this version.
- **Sound** is synthesised with the Web Audio API; there are no audio files to ship.

## Rule decisions beyond the original brief

- A 5 lets the player freely choose a Pawn or the King.
- Pawns move exactly one square (no double step).
- A promotion type is "missing" when the owner currently has none of it on the board.
- Waiting pawns can be captured.
- Pieces removed when their King is captured do not count as captures in the statistics.
- Skipping a die is always allowed, even when a legal move exists.

## Known limitations

- Local play only; no computer opponents and no online multiplayer yet.
- Piece artwork and layouts have not been checked in a real browser by the developer. Please review them visually.
- Framer Motion and Lucide icons were not used; animations are CSS-based.

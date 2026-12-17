import { Logo } from '../Logo/Logo';

export function MainMenu({ onPlay, onRules, onSettings, onAbout }: { onPlay: () => void; onRules: () => void; onSettings: () => void; onAbout: () => void }) {
  return (
    <main className="menu">
      <div className="menu__card">
        <h1 className="menu__logo"><Logo /></h1>
        <p className="tagline">Four Kingdoms. Two Alliances. One Crown.</p>
        <nav>
          <button className="btn btn--big" onClick={onPlay}>Play Game</button>
          <button className="btn btn--ghost btn--big" onClick={onRules}>How to Play</button>
          <button className="btn btn--ghost btn--big" onClick={onSettings}>Settings</button>
          <button className="btn btn--ghost btn--big" onClick={onAbout}>About the Game</button>
        </nav>
      </div>
    </main>
  );
}

import { useState } from 'react';
import type { PlayerNames, Settings } from './types/game.types';
import { PLAYERS, TURN_ORDER } from './engine/pieces';
import { MainMenu } from './components/MainMenu/MainMenu';
import { GameSetup } from './components/GameSetup/GameSetup';
import { Game } from './components/Game';
import { RulesModal } from './components/RulesModal/RulesModal';
import { Modal } from './components/Modal/Modal';
import { PieceDefs } from './components/ChessPiece/PieceDefs';

type Screen = 'menu' | 'setup' | 'game';
type Overlay = 'rules' | 'settings' | 'about' | null;

const defaultNames = Object.fromEntries(TURN_ORDER.map(p => [p, PLAYERS[p].name])) as PlayerNames;
function loadSettings(): Settings {
  try { return { sound: true, hints: true, ...JSON.parse(localStorage.getItem('chaturanga.settings') ?? '{}') }; } catch { return { sound: true, hints: true }; }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [names, setNames] = useState<PlayerNames>(defaultNames);
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [gameKey, setGameKey] = useState(0);
  const update = (s: Settings) => { setSettings(s); try { localStorage.setItem('chaturanga.settings', JSON.stringify(s)); } catch { /* ignore */ } };

  return (
    <>
      <PieceDefs />
      {screen === 'menu' && <MainMenu onPlay={() => setScreen('setup')} onRules={() => setOverlay('rules')} onSettings={() => setOverlay('settings')} onAbout={() => setOverlay('about')} />}
      {screen === 'setup' && <GameSetup initial={names} onBack={() => setScreen('menu')} onStart={n => { setNames(n); setGameKey(k => k + 1); setScreen('game'); }} />}
      {screen === 'game' && <Game key={gameKey} names={names} settings={settings} onMenu={() => setScreen('menu')} onRules={() => setOverlay('rules')} onSettings={() => setOverlay('settings')} />}
      {overlay === 'rules' && <RulesModal onClose={() => setOverlay(null)} />}
      {overlay === 'settings' && (
        <Modal title="Settings" onClose={() => setOverlay(null)}>
          <label className="toggle"><input type="checkbox" checked={settings.sound} onChange={e => update({ ...settings, sound: e.target.checked })} /> Sound effects</label>
          <label className="toggle"><input type="checkbox" checked={settings.hints} onChange={e => update({ ...settings, hints: e.target.checked })} /> Show legal-move hints</label>
        </Modal>
      )}
      {overlay === 'about' && (
        <Modal title="About the Game" onClose={() => setOverlay(null)}>
          <p>Chaturanga is inspired by the historical Indian games Chaturanga and Chaturaji: four armies, two alliances, dice-driven moves, and a single crown to win.</p>
        </Modal>
      )}
    </>
  );
}

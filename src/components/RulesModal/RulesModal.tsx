import { Modal } from '../Modal/Modal';

export function RulesModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="How to Play" onClose={onClose} wide>
      <div className="rules">
        <h3>Goal</h3><p>Two teams of two: <b>Yellow &amp; Green</b> versus <b>Black &amp; Red</b>. Allies sit in opposite corners. A team wins when <b>both opposing Kings</b> are captured.</p>
        <h3>Your turn</h3><p>Roll two dice. Each die is one move, in either order. The same piece may move twice. You may skip a die, and nothing is rerolled automatically.</p>
        <table className="stats"><thead><tr><th>Die</th><th>Piece you may move</th></tr></thead>
          <tbody><tr><td>2</td><td>Boat (Nauka)</td></tr><tr><td>3</td><td>Horse (Ashva)</td></tr><tr><td>4</td><td>Elephant (Gaja)</td></tr><tr><td>5</td><td>Pawn (Pada) or King (Raja)</td></tr></tbody></table>
        <h3>Movement</h3>
        <ul>
          <li><b>King:</b> one square in any direction.</li>
          <li><b>Elephant:</b> any distance horizontally or vertically; cannot jump.</li>
          <li><b>Horse:</b> L-shape (two + one); jumps over pieces.</li>
          <li><b>Boat:</b> exactly two squares diagonally; jumps over the middle square.</li>
          <li><b>Pawn:</b> one square toward the centre/opposite edge; captures diagonally forward.</li>
        </ul>
        <h3>Capturing</h3><p>Move onto an opponent to capture it. You can never capture or share a square with an ally. Points (Pawn 1, Boat 2, Horse 3, Elephant 4, King 5) are statistics only.</p>
        <h3>Elimination</h3><p>When a King is captured, that player is eliminated and all their pieces leave the board. Their ally plays on alone.</p>
        <h3>Promotion</h3><p>A pawn reaching the far edge becomes an Elephant, Horse or Boat the owner has lost (never a King). If nothing is lost, it waits there immobile and is promoted as soon as a matching piece is captured.</p>
      </div>
    </Modal>
  );
}

// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen, cleanup, fireEvent, waitFor } from '@testing-library/react';
import App from '../src/App';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('UI playthrough', () => {
  it('rolls, selects a pawn, shows legal moves, moves it, and logs the move', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.99); // both dice = 5 (Pawn / King)
    render(<App />);
    fireEvent.click(screen.getByText('Play Game'));
    fireEvent.click(screen.getByText('Start Game'));
    fireEvent.click(screen.getByText('Roll Dice'));
    await waitFor(() => expect(screen.getByText('Skip 5')).toBeTruthy(), { timeout: 3000 });
    const sq = (n: string) => document.querySelector(`[data-square="${n}"]`)!;
    const pc = (n: string) => document.querySelector(`.pc[data-at="${n}"]`);
    expect(pc('b2')!.className).toContain('pc--movable');
    expect(pc('a2')!.className).not.toContain('pc--movable'); // horse is not allowed by a 5
    fireEvent.click(sq('b2'));
    expect(sq('c2').className).toContain('sq--legal');
    fireEvent.click(sq('c2'));
    expect(pc('c2')).not.toBeNull();
    expect(pc('b2')).toBeNull();
    expect(screen.getByText(/Yellow Pawn b2→c2/)).toBeTruthy();
  });
  it('lets Escape close dialogs', () => {
    render(<App />);
    fireEvent.click(screen.getByText('How to Play'));
    expect(screen.getByRole('dialog')).toBeTruthy();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

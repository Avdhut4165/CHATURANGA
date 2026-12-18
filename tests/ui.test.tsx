// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import App from '../src/App';

afterEach(cleanup);

describe('UI smoke test', () => {
  it('goes from the menu to a playable board with 32 pieces and a Roll button', () => {
    render(<App />);
    fireEvent.click(screen.getByText('Play Game'));
    fireEvent.click(screen.getByText('Start Game'));
    expect(document.querySelectorAll('.sq')).toHaveLength(64);
    expect(document.querySelectorAll('.pc:not(.pc--ghost) svg')).toHaveLength(32);
    expect((screen.getByText('Roll Dice') as HTMLButtonElement).disabled).toBe(false);
  });
  it('explains illegal clicks instead of moving before a roll', () => {
    render(<App />);
    fireEvent.click(screen.getByText('Play Game'));
    fireEvent.click(screen.getByText('Start Game'));
    fireEvent.click(document.querySelector('[data-square="a4"]')!);
    expect(screen.getAllByText('Roll the dice first.').length).toBeGreaterThan(0);
  });
  it('opens and resumes the pause menu', () => {
    render(<App />);
    fireEvent.click(screen.getByText('Play Game'));
    fireEvent.click(screen.getByText('Start Game'));
    fireEvent.click(screen.getByText('Pause'));
    fireEvent.click(screen.getByText('Resume'));
    expect(screen.queryByText('Paused')).toBeNull();
  });
});

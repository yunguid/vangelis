import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import NowPlaying from './NowPlaying.jsx';

const renderBar = (props = {}) => {
  const handlers = { onToggle: vi.fn(), onPrevious: vi.fn(), onNext: vi.fn() };
  render(<NowPlaying title="Pernambuco" composer="Luiz Bonfá" isPlaying {...handlers} {...props} />);
  return handlers;
};

describe('now playing', () => {
  it('names the piece and reaches its transport', () => {
    const handlers = renderBar();
    const bar = screen.getByRole('group', { name: 'Now playing' });
    expect(within(bar).getByText('Pernambuco')).toBeInTheDocument();
    expect(within(bar).getByText('Luiz Bonfá')).toBeInTheDocument();
    fireEvent.click(within(bar).getByRole('button', { name: 'Pause' }));
    fireEvent.click(within(bar).getByRole('button', { name: 'Previous piece' }));
    fireEvent.click(within(bar).getByRole('button', { name: 'Next piece' }));
    expect(handlers.onToggle).toHaveBeenCalledTimes(1);
    expect(handlers.onPrevious).toHaveBeenCalledTimes(1);
    expect(handlers.onNext).toHaveBeenCalledTimes(1);
  });

  it('offers play while stopped, and waits while a chosen piece loads', () => {
    renderBar({ isPlaying: false, isLoading: true });
    expect(screen.getByRole('button', { name: 'Play' })).toBeDisabled();
  });

  it('carries no lesson or journey links', () => {
    renderBar();
    const bar = screen.getByRole('group', { name: 'Now playing' });
    expect(within(bar).getAllByRole('button')).toHaveLength(3);
    expect(within(bar).queryByRole('link')).not.toBeInTheDocument();
  });
});

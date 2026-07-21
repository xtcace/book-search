import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookCard from './BookCard';

const baseBook = {
  id: 'abc123',
  title: 'The Left Hand of Darkness',
  authors: ['Ursula K. Le Guin'],
  description: 'A envoy is sent to a wintry planet to convince its people to join an alliance.',
  imageLink: 'https://example.com/cover.jpg',
};

describe('BookCard', () => {
  it('renders the title, author, and description when it receives props', () => {
    render(<BookCard book={baseBook} onSelect={() => {}} />);

    expect(screen.getByText('The Left Hand of Darkness')).toBeInTheDocument();
    expect(screen.getByText('Ursula K. Le Guin')).toBeInTheDocument();
    expect(
      screen.getByText(/envoy is sent to a wintry planet/i)
    ).toBeInTheDocument();
  });

  it('shows a fallback instead of a broken image when imageLink is missing', () => {
    const bookWithoutCover = { ...baseBook, imageLink: null };
    render(<BookCard book={bookWithoutCover} onSelect={() => {}} />);

    expect(screen.getByText('No cover')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('calls onSelect with the book when clicked', async () => {
    const user = userEvent.setup();
    const handleSelect = vi.fn();
    render(<BookCard book={baseBook} onSelect={handleSelect} />);

    await user.click(screen.getByRole('button'));

    expect(handleSelect).toHaveBeenCalledWith(baseBook);
  });
});

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const mockResponse = {
  items: [
    {
      id: 'book-1',
      volumeInfo: {
        title: 'Project Hail Mary',
        authors: ['Andy Weir'],
        description: 'A lone astronaut must save the earth from disaster.',
        imageLinks: { thumbnail: 'https://example.com/cover.jpg' },
        publishedDate: '2021',
        publisher: 'Ballantine Books',
        pageCount: 496,
        language: 'en',
        categories: ['Fiction'],
      },
    },
  ],
};

beforeEach(() => {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(mockResponse),
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('App', () => {
  it('searches, renders a result, and opens the modal when the card is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/search the archive/i), 'hail mary');
    await user.click(screen.getByRole('button', { name: /search/i }));

    await waitFor(() => {
      expect(screen.getByText('Project Hail Mary')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /project hail mary/i }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('shows a no-results message when the API returns nothing', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({}),
    });
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/search the archive/i), 'zzzznotabook');
    await user.click(screen.getByRole('button', { name: /search/i }));

    await waitFor(() => {
      expect(screen.getByText(/no results for that search/i)).toBeInTheDocument();
    });
  });
});

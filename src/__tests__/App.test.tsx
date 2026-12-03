import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../app/App';
import * as contactService from '../services/contactService';

describe('PK Portfolio React Application', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.body.removeAttribute('data-theme');
    window.history.pushState({}, '', '/');
  });

  it('renders all primary portfolio sections and headings', async () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /Kawin Prabhakaran/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Who I Am/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Professional Experience/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Academic Background/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Featured Work/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Technical Arsenal/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Credentials/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Recognition/i })).toBeInTheDocument();
  });

  it('toggles dark/light theme and persists preference to localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggle = screen.getByRole('button', { name: /switch to dark mode/i });
    await user.click(toggle);

    expect(document.body.getAttribute('data-theme')).toBe('dark');
    expect(window.localStorage.getItem('theme')).toBe('dark');

    const toggleBack = screen.getByRole('button', { name: /switch to light mode/i });
    await user.click(toggleBack);

    expect(document.body.getAttribute('data-theme')).toBe('light');
    expect(window.localStorage.getItem('theme')).toBe('light');
  });

  it('opens experience modal with details & tech stack and closes via Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    const v3Tile = screen.getByRole('button', { name: /Data Science Intern/i });
    await user.click(v3Tile);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveClass('active');
    expect(within(dialog).getByText('Data Science Intern')).toBeInTheDocument();
    expect(within(dialog).getByText('V3 Analytics')).toBeInTheDocument();
    expect(within(dialog).getByText('2024 (6 Months)')).toBeInTheDocument();
    expect(within(dialog).getByText('scikit-learn')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(dialog).not.toHaveClass('active');
  });

  it('switches stages in the Hero interactive architecture pipeline', async () => {
    const user = userEvent.setup();
    render(<App />);

    const pipelineTablist = screen.getByRole('tablist', { name: /Pipeline stages/i });
    const stages = within(pipelineTablist).getAllByRole('tab');
    expect(stages).toHaveLength(3);
    expect(stages[1]).toHaveAttribute('aria-selected', 'true');

    await user.click(stages[0]);
    expect(stages[0]).toHaveAttribute('aria-selected', 'true');
    expect(
      await screen.findByText(/SOP chunking, embeddings, and indexed vector retrieval\./i)
    ).toBeInTheDocument();
  });

  it('filters projects across the architectural grid tabs', async () => {
    const user = userEvent.setup();
    render(<App />);

    const projectTablist = screen.getByRole('tablist', { name: /Filter projects by domain/i });
    const tabs = within(projectTablist).getAllByRole('tab');
    expect(tabs).toHaveLength(5);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('link', { name: /^Enterprise RAG Assistant$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Arogyam\.ai$/i })).toBeInTheDocument();

    const ragTab = within(projectTablist).getByRole('tab', { name: /RAG & MCP/i });
    await user.click(ragTab);

    expect(ragTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('link', { name: /^Enterprise RAG Assistant$/i })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /^MCP-Based Plane Integration$/i })
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByRole('link', { name: /^Arogyam\.ai$/i })).not.toBeInTheDocument();
    });
  });

  it('validates contact form fields and submits valid message', async () => {
    vi.spyOn(contactService, 'submitContactMessage').mockResolvedValueOnce({
      success: true,
      message: 'Message Sent!',
    });
    const user = userEvent.setup();
    render(<App />);

    const submitBtn = screen.getByRole('button', { name: /Send Message/i });
    await user.click(submitBtn);

    expect(await screen.findByText(/Please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter your email/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter your mobile number/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter your message/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Your Name/i), 'Test User');
    await user.type(screen.getByLabelText(/Your Email/i), 'test@example.com');
    await user.type(screen.getByLabelText(/Your Mobile Number/i), '+91 9876543210');
    await user.type(screen.getByLabelText(/Your Message/i), 'Hello Kawin!');
    await user.click(submitBtn);

    await waitFor(
      () => {
        expect(screen.getByRole('button', { name: /Message Sent!/i })).toBeInTheDocument();
      },
      { timeout: 3000 }
    );

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 2100));
    });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Send Message/i })).toBeEnabled();
    });
  }, 10000);

  it('renders 404 page for unknown routes with link back home', async () => {
    window.history.pushState({}, '', '/non-existent-route');
    render(<App />);

    expect(await screen.findByText('404')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Page Not Found/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back to Portfolio/i })).toHaveAttribute('href', '/');
  });
});

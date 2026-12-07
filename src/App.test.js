import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { SITE_CONFIG } from './config';

beforeEach(() => {
  window.localStorage.clear();
  window.history.pushState({}, '', '/');
});

test('renders Jervix Publications hero headline, featured book, and header Login link', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', {
      name: /stories, ideas & tools for your next chapter\./i,
      level: 1,
    })
  ).toBeInTheDocument();
  expect(
    screen.getAllByRole('heading', {
      name: /the resume that gets noticed/i,
    }).length
  ).toBeGreaterThan(0);
  expect(screen.getByRole('link', { name: /^login$/i })).toHaveAttribute(
    'href',
    '/login'
  );
});

test('renders Our Story & Brand Purpose storytelling experience without fake stats', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', {
      name: /more than books\. a purpose to empower\./i,
      level: 2,
    })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', {
      name: /every big journey starts with one meaningful step\./i,
      level: 3,
    })
  ).toBeInTheDocument();
  expect(
    screen.getAllByText(SITE_CONFIG.motto).length
  ).toBeGreaterThan(0);
  expect(
    screen.getByRole('heading', {
      name: /one book at a time\. one step forward\./i,
      level: 3,
    })
  ).toBeInTheDocument();
  expect(screen.queryByText(/1000\+/i)).not.toBeInTheDocument();
});

test("renders What You'll Learn, What's Included, eBook-only pricing, and configurable Amazon CTA", () => {
  render(<App />);
  expect(
    screen.getByText(/make your resume more ats-friendly\./i)
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /a 7-day action plan\./i, level: 3 })
  ).toBeInTheDocument();
  expect(screen.getAllByText(/₹49/).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/₹149/).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/ebook only/i).length).toBeGreaterThan(0);
  const amazonLinks = screen.getAllByRole('link', {
    name: /kindle ebook on amazon/i,
  });
  expect(amazonLinks.length).toBeGreaterThan(0);
  amazonLinks.forEach((link) => {
    expect(link).toHaveAttribute(
      'href',
      SITE_CONFIG.books.resumeThatGetsNoticed.amazonUrl
    );
  });
});

test('submits reader notification form', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText(/email address/i), {
    target: { value: 'reader@example.com' },
  });
  fireEvent.click(screen.getByRole('button', { name: /notify me/i }));
  expect(screen.getByRole('status')).toHaveTextContent(
    /upcoming jervix publications releases/i
  );
});

test('navigates from Header Login to Register, logs into Dashboard, and uses ATS Resume Builder', () => {
  render(<App />);

  // Click Login in Header
  fireEvent.click(screen.getByRole('link', { name: /^login$/i }));
  expect(
    screen.getByRole('heading', { name: /welcome back to jervix/i })
  ).toBeInTheDocument();

  // Navigate to Register page
  fireEvent.click(
    screen.getByRole('link', { name: /register for an account/i })
  );
  expect(
    screen.getByRole('heading', { name: /register at jervix/i })
  ).toBeInTheDocument();

  // Fill Register form and submit
  fireEvent.change(screen.getByLabelText(/full name/i), {
    target: { value: 'Priya Verma' },
  });
  fireEvent.change(screen.getByLabelText(/email address/i), {
    target: { value: 'priya@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/^password$/i), {
    target: { value: 'secret123' },
  });
  fireEvent.change(screen.getByLabelText(/confirm password/i), {
    target: { value: 'secret123' },
  });
  fireEvent.click(screen.getByRole('button', { name: /create account/i }));

  // Dashboard renders purchased book and featured/related books
  expect(
    screen.getByRole('heading', { name: /welcome back, priya verma/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /my purchased books/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /featured & related books/i })
  ).toBeInTheDocument();

  // Open ATS Resume Builder
  fireEvent.click(screen.getByRole('link', { name: /ats resume builder/i }));
  expect(
    screen.getByRole('heading', { name: /ats resume builder/i, level: 1 })
  ).toBeInTheDocument();

  // Select Executive Minimal theme and edit Full Name
  fireEvent.click(screen.getByRole('button', { name: /executive minimal/i }));
  fireEvent.change(screen.getByLabelText(/full name/i), {
    target: { value: 'Priya Verma' },
  });

  const preview = screen.getByRole('article', {
    name: /live ats resume preview/i,
  });
  expect(preview).toHaveClass('ats-sheet--executive-minimal');
  expect(preview).toHaveTextContent('Priya Verma');
});

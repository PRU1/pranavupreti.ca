import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

beforeAll(() => {
  window.scrollTo = jest.fn();
});

test('switches between work entries', () => {
  render(<App />);
  expect(screen.getByText(/Undergraduate Researcher/)).toBeInTheDocument();
  userEvent.click(screen.getByRole('button', { name: /Mount Sinai Hospital/ }));
  expect(screen.getByText(/Algorithm Developer/)).toBeInTheDocument();
});

test('research and projects have independent views', () => {
  render(<App />);
  const navigate = hash => act(() => {
    window.history.replaceState(null, '', hash);
    window.dispatchEvent(new Event('hashchange'));
  });
  navigate('#research');
  expect(screen.getByRole('heading', { name: 'Research' })).toBeInTheDocument();
  expect(screen.queryByText(/plot2spectra/)).toBeNull();
  navigate('#projects');
  expect(screen.getByText(/Grating couplers & silicon/)).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Research' })).toBeNull();
  navigate('#home');
});

test('gallery carousel cycles through captions on next/prev', () => {
  render(<App />);

  expect(screen.getByText('Jokers Hill trail')).toBeInTheDocument();

  userEvent.click(screen.getByLabelText('Next photo'));
  expect(screen.getByText('Twinning with my dog Milo')).toBeInTheDocument();

  userEvent.click(screen.getByLabelText('Previous photo'));
  expect(screen.getByText('Jokers Hill trail')).toBeInTheDocument();
});

test('all gallery photos are reachable and the carousel wraps', () => {
  render(<App />);
  const photos = screen.getAllByRole('button', { name: /^Show photo:/ });
  expect(photos).toHaveLength(16);
  photos.forEach(photo => {
    expect(screen.getByAltText(photo.getAttribute('aria-label').slice(12))).toBeVisible();
    userEvent.click(screen.getByLabelText('Next photo'));
  });
  expect(screen.getByAltText('Jokers Hill trail')).toBeVisible();
});

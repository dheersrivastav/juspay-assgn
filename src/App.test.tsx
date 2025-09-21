import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// Mock the router
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useLocation: () => ({
    pathname: '/',
  }),
}));

test('renders landing page', () => {
  render(<App />);
  const titleElement = screen.getByText(/UI DEVELOPER/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders company name', () => {
  render(<App />);
  const companyElement = screen.getByText(/Juspay Technologies Private Limited/i);
  expect(companyElement).toBeInTheDocument();
});

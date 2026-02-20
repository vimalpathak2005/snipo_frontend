// src/__tests__/test-utils.jsx
import React from 'react';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';

const AllTheProviders = ({ children }) => {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      {children}
    </BrowserRouter>
  );
};

const customRender = (ui, options) =>
  render(ui, { wrapper: AllTheProviders, ...options });

describe('Test Utils', () => {
  test('customRender works', () => {
    const { container } = customRender(<div>Test</div>);
    expect(container).toBeInTheDocument();
  });
});

export * from '@testing-library/react';
export { customRender as render };
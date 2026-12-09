import React from 'react';
import { expect, rs, test } from '@rstest/core';
import { render } from '@testing-library/react';
import App from './App';

rs.mock('./services/socket', () => ({ socket: { on() {}, off() {}, emit() {} } }));

test('opens the clear chat route', () => {
  window.history.replaceState(null, '', '/clearChat');
  const { getByRole } = render(<App />);
  expect(getByRole('button', { name: 'Clear Chat Data' })).toBeTruthy();
});

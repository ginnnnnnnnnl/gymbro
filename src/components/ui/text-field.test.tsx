import { render, screen, cleanup } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { TextField } from './text-field';

afterEach(cleanup);

test('label is linked to input', () => {
    render(<TextField label='Email' name='email' type='email' />);
    const input = screen.getByLabelText('Email');
    expect(input.getAttribute('name')).toBe('email');
});

test('shows error text and marks input invalid', () => {
    render(<TextField label='Password' name='password' error='Too short' />);
    expect(screen.getByText('Too short')).toBeTruthy();
    expect(screen.getByLabelText('Password').getAttribute('aria-invalid')).toBe('true');
});
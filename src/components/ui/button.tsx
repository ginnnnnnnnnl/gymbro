import type { ComponentProps } from 'react';

export function Button({ className = '', type = 'submit', ...props }:
    ComponentProps<'button'>) {
    return (
        <button
            type={type}
            className={`h-12 w-full rounded-xl bg-indigo px-4 font-semibold
                    text-white hover:bg-indigo/90 focus-visible:outline-2
                    focus-visible:outline-offset-2 focus-visible:outline-lilac
                    disabled:opacity-60 ${className}`}
            {...props}
        />
    );
}

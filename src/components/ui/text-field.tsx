import type { ComponentProps } from "react";

type TextFieldProps = ComponentProps<'input'> & {
    label: string;
    name: string;
    error?: string;
};

export function TextField({ label, name, type = 'text', error, ...props }:
    TextFieldProps) {
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={name} className="text-sm font-medium text-ink">
                {label}
            </label>
            <input
                id={name}
                name={name}
                type={type}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${name}-error` : undefined}
                className="h-12 rounded-xl border border-line bg-white px-4 text-base
                    text-ink outline-none focus:border-indigo focus:ring-2 focus:ring-lilac
                    aria-invalid:border-warn"
                {...props}
            />
            {error && (
                <p id={`${name}-error`} className="text-sm text-warn">
                    {error}
                </p>
            )}
        </div>
    );
}
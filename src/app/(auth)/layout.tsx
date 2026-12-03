import type { ReactNode } from "react";

export default function AuthLayout({ children }: {
    children: ReactNode
}) {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center px-5 py-10">
            <p className="mb-6 font-display text-3xl font-bold text-indigo">
                Gym Bro
            </p>
            <div className="w-full max-w-sm rounded-3xl border border-line bg-white p-6 shadow-sm">
                {children}
            </div>
        </main>
    );
}
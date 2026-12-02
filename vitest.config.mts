import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],                 //let tests understand react
    resolve: { tsconfigPaths: true },     //make "@/lib/..." imports work in components (.tsx)
    test: {
        environment: "jsdom",               // fake browser, for component test
        include: ["src/**/*.test.{ts,tsx}", "tests/**/*.test.ts"],  // where test file lives
    },
});
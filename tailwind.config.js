/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                bg: "var(--bg)",
                surface: "var(--surface)",
                primary: {
                    DEFAULT: "var(--primary)",
                    hover: "var(--primary-hover)",
                },
                text: {
                    main: "var(--text-main)",
                    muted: "var(--text-muted)",
                },
                success: "var(--success)",
                error: "var(--error)",
                warning: "var(--warning)",
            },
            borderRadius: {
                ui: "var(--radius)",
            },
            borderColor: {
                main: "var(--border)",
            }
        },
    },
    plugins: [],
};
/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#10b981",
                "primary-dark": "#059669",
                secondary: "#3b82f6",
                accent: "#dcfce7",
                background: "#020617",
                surface: "#0f172a",
                text: "#f8fafc",
                "text-muted": "#94a3b8",
            },
            fontFamily: {
                main: ['Inter', 'sans-serif'],
                heading: ['Outfit', 'sans-serif'],
            },
            boxShadow: {
                'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
                'glass-hover': '0 12px 40px rgba(0, 0, 0, 0.4)',
            },
            backgroundImage: {
                'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%)',
            }
        },
    },
    plugins: [],
}

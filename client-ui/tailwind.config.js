/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: "hsl(222, 47%, 11%)",
                "bg-soft": "hsl(222, 47%, 15%)",
                accent: "hsl(250, 89%, 67%)",
                "accent-glow": "hsla(250, 89%, 67%, 0.4)",
                "text-main": "hsl(210, 40%, 98%)",
                "text-muted": "hsl(215, 20%, 65%)",
                "glass-bg": "hsla(222, 47%, 7%, 0.6)",
                "glass-border": "hsla(210, 40%, 98%, 0.08)",
            },
            borderRadius: {
                'xl': '24px',
                'lg': '16px',
            },
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
            },
            animation: {
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'slide-up': 'slideUp 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards',
                'spin-slow': 'spin 8s linear infinite',
            },
            keyframes: {
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            },
        },
    },
    plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                eclipse: {
                    DEFAULT: 'rgb(var(--color-primary-bg) / <alpha-value>)',
                    deep: 'rgb(var(--color-primary-deep) / <alpha-value>)',
                    surface: 'rgb(var(--color-primary-surface) / <alpha-value>)',
                    elevated: 'rgb(var(--color-primary-elevated) / <alpha-value>)',
                },
                titanium: {
                    DEFAULT: 'rgb(var(--color-secondary) / <alpha-value>)',
                    muted: 'rgb(var(--color-secondary-muted) / <alpha-value>)',
                    bright: 'rgb(var(--color-secondary-bright) / <alpha-value>)',
                },
                'amber-flash': {
                    DEFAULT: 'rgb(var(--color-accent) / <alpha-value>)',
                    hover: 'rgb(var(--color-accent-hover) / <alpha-value>)',
                    dim: 'rgb(var(--color-accent-dim) / <alpha-value>)',
                },
                'on-accent': 'rgb(var(--color-on-accent) / <alpha-value>)',
                scooter: {
                    50: '#ecffff',
                    100: '#cffdfe',
                    200: '#a6f7fb',
                    300: '#68f0f8',
                    400: '#24deec',
                    500: '#08c0d1',
                    600: '#0a9ab0',
                    700: '#0f7b8f',
                    800: '#166474',
                    900: '#175362',
                    950: '#093743',
                },
                mango: {
                    50: '#fef9ec',
                    100: '#faedcb',
                    200: '#f6da91',
                    300: '#f0bd4f',
                    400: '#edaa32',
                    500: '#e6891a',
                    600: '#cb6714',
                    700: '#a94814',
                    800: '#8a3816',
                    900: '#712f16',
                    950: '#411607',
                },
            },
            fontFamily: {
                display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
                sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'monospace'],
            },
            boxShadow: {
                'amber-glow': 'var(--shadow-accent-glow)',
                'amber-glow-lg': 'var(--shadow-accent-glow-lg)',
                'card-dark': 'var(--shadow-card)',
            },
        },
    },
    plugins: [],
}

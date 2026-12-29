/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                // Channels, so opacity classes such as bg-bg/85 work
                bg: 'rgb(var(--bg) / <alpha-value>)',
                surface: 'var(--surface)',
                raised: 'rgb(var(--raised) / <alpha-value>)',
                ink: 'var(--ink)',
                muted: 'var(--muted)',
                faint: 'var(--faint)',
                line: 'var(--line)',
                'line-2': 'var(--line-2)',
                'line-input': 'var(--line-input)',
                accent: 'rgb(var(--accent) / <alpha-value>)',
                focus: 'var(--focus)',
                success: 'var(--success)',
                warn: 'var(--warn)',
                danger: 'var(--danger)',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            borderRadius: {
                card: '12px',
            },
            maxWidth: {
                site: '1200px',
                'site-xl': '1360px',
            },
            transitionTimingFunction: {
                out: 'cubic-bezier(.16,1,.3,1)',
            },
        },
    },
    plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050807',
        panel: '#0c100e',
        panel2: '#101613',
        line: '#1f2a24',
        accent: '#10b981',
        accentdark: '#047857',
        mint: '#6ee7b7',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(16,185,129,.55)' },
          '100%': { boxShadow: '0 0 0 12px rgba(16,185,129,0)' },
        },
        blink: { '0%,49%': { opacity: '1' }, '50%,100%': { opacity: '0' } },
        shimmer: { '0%': { backgroundPosition: '0% 50%' }, '100%': { backgroundPosition: '200% 50%' } },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 1.8s ease-out infinite',
        blink: 'blink 1s step-end infinite',
        shimmer: 'shimmer 6s linear infinite',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(16,185,129,.35), 0 18px 50px -18px rgba(16,185,129,.45)',
        card: '0 20px 45px -24px rgba(0,0,0,.9)',
      },
    },
  },
  plugins: [],
};

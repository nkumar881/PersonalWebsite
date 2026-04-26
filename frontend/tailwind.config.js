/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#050816',
        ink: '#091120',
        panel: '#0f1728',
        panelSoft: '#13203a',
        neonBlue: '#38bdf8',
        neonPurple: '#8b5cf6',
        neonPink: '#ec4899',
        neonGreen: '#34d399',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 0 1px rgba(56, 189, 248, 0.2), 0 0 30px rgba(56, 189, 248, 0.18)',
        card: '0 20px 60px rgba(5, 8, 22, 0.55)',
      },
      backgroundImage: {
        mesh:
          'radial-gradient(circle at top, rgba(56,189,248,0.18), transparent 30%), radial-gradient(circle at 80% 20%, rgba(139,92,246,0.16), transparent 24%), radial-gradient(circle at 50% 100%, rgba(236,72,153,0.12), transparent 28%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
        pulseGrid: {
          '0%, 100%': { opacity: '0.25' },
          '50%': { opacity: '0.55' },
        },
        drift: {
          '0%': { transform: 'translateX(-10%)' },
          '100%': { transform: 'translateX(10%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGrid: 'pulseGrid 5s ease-in-out infinite',
        drift: 'drift 10s linear infinite alternate',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
// Colour and type tokens are kept in sync with the Nyx launcher
// (launcher/tailwind.config.js) so the site and the app read as one product.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#000000',
        elevated: '#1A1A1A',
        elevated2: '#2D2D2D',
        border: '#404040',
        borderLight: 'rgba(255,255,255,0.08)',
        accent: '#9CD45B',
        accentLight: '#B4E37D',
        accentDark: '#7FB83E',
        accentDeep: '#3F6321',
        accentSoft: 'rgba(156, 212, 91, 0.15)',
        accentSoft2: 'rgba(156, 212, 91, 0.08)',
        accentGlow: 'rgba(156, 212, 91, 0.3)',
        green: '#9CD45B',
        red: '#E63946',
        orange: '#FF8C42',
        discord: '#5865F2',
        textPrimary: '#FFFFFF',
        textSecondary: '#B0B0B0',
        textMuted: '#808080',
        textDisabled: '#6D6D6D',
      },
      fontFamily: {
        manrope: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        pill: '9999px',
        xl2: '20px',
        xl3: '24px',
      },
      boxShadow: {
        'glow-accent': '0 0 20px rgba(156, 212, 91, 0.3)',
        'glow-accent-sm': '0 0 8px rgba(156, 212, 91, 0.3)',
        card: '0 4px 24px rgba(0, 0, 0, 0.4)',
        'card-hover': '0 8px 32px rgba(0, 0, 0, 0.5)',
        lift: '0 24px 60px -20px rgba(0, 0, 0, 0.8)',
      },
      maxWidth: {
        wrap: '1180px',
      },
      transitionTimingFunction: {
        // redENGINE's entrance curve (Tailwind ease-out)
        rise: 'cubic-bezier(0, 0, 0.2, 1)',
        smooth: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      },
      // `rise` and `shimmer` are intentionally absent: they are driven from
      // plain CSS in index.css, and Tailwind would drop keyframes for
      // utilities that never appear in the markup.
      animation: {
        // Timings lifted from redengine.net so the motion feel matches
        float: 'float 3s ease-in-out infinite',
        'glow-sweep': 'glowSweep 5s ease-in-out infinite',
        'glow-pulse': 'glowPulse 5s ease-in-out infinite',
        blink: 'blink 1.5s ease-in-out infinite',
        eq: 'eq 3.4s ease-in-out infinite alternate',
        drift: 'drift 22s cubic-bezier(0.22, 0.61, 0.36, 1) infinite alternate',
        fill: 'fill 4.5s cubic-bezier(0.22, 0.61, 0.36, 1) infinite',
        marquee: 'marquee 38s linear infinite',
        'spin-slow': 'spin 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-10px) scale(1.02)' },
          '100%': { transform: 'translateY(0px) scale(1)' },
        },
        glowSweep: {
          '0%': { transform: 'translateX(-50%) scale(0.1)' },
          '35%': { transform: 'translateX(0) scale(1)' },
          '45%': { transform: 'translateX(60%) scale(0)' },
          '100%': { transform: 'translateX(80%) scale(0)' },
        },
        glowPulse: {
          '0%': { opacity: '0.8', transform: 'scale(0.9)' },
          '35%': { opacity: '1', transform: 'scale(1)' },
          '45%': { opacity: '0.9', transform: 'scale(0.95)' },
          '100%': { opacity: '0.8', transform: 'scale(0.9)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
        eq: {
          '0%': { transform: 'scaleY(0.5)', opacity: '0.35' },
          '100%': { transform: 'scaleY(1)', opacity: '0.9' },
        },
        drift: {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '100%': { transform: 'translate(34px, 26px) scale(1.1)' },
        },
        fill: {
          '0%': { width: '8%' },
          '70%': { width: '86%' },
          '100%': { width: '96%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        hud: {
          void: '#0B1020',
          abyss: '#070B16',
          panel: '#111A2E',
          elevated: '#17233B',
          violet: '#8B5CF6',
          'violet-bright': '#A78BFA',
          'violet-deep': '#6D28D9',
          cyan: '#06B6D4',
          'cyan-bright': '#22D3EE',
          'cyan-deep': '#0891B2',
          emerald: '#22C55E',
          success: '#22C55E',
          amber: '#F59E0B',
          rose: '#F43F5E',
          text: '#F8FAFC',
          muted: '#94A3B8',
        },
      },
      fontFamily: {
        display: [
          '"Chakra Petch"',
          '"Space Grotesk"',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        sans: [
          '"Plus Jakarta Sans"',
          'Inter',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      boxShadow: {
        'hud-violet': '0 0 22px -4px rgba(139, 92, 246, 0.45)',
        'hud-cyan': '0 0 22px -4px rgba(6, 182, 212, 0.4)',
        'hud-glow':
          '0 0 26px -6px rgba(139, 92, 246, 0.38), 0 0 14px -4px rgba(6, 182, 212, 0.28)',
        'hud-panel':
          '0 12px 32px -12px rgba(3, 7, 18, 0.85), inset 0 1px 0 0 rgba(255, 255, 255, 0.06)',
      },
      backgroundImage: {
        'hud-gradient': 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
        'hud-surface':
          'linear-gradient(180deg, rgba(23, 35, 59, 0.78) 0%, rgba(17, 26, 46, 0.92) 100%)',
        'hud-grid':
          'linear-gradient(to right, rgba(139, 92, 246, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.06) 1px, transparent 1px)',
      },
      backgroundSize: {
        'hud-grid': '32px 32px',
      },
      keyframes: {
        'hud-pulse': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.55', transform: 'scale(0.92)' },
        },
        'hud-shimmer': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
      },
      animation: {
        'hud-pulse': 'hud-pulse 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'hud-shimmer': 'hud-shimmer 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

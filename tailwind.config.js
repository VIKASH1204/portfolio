/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          light: '#FAFAFA',
          dark: '#0A0A0B',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#131316',
        },
        border: {
          light: '#E5E5E7',
          dark: '#232326',
        },
        accent: {
          DEFAULT: '#4F46E5',
          soft: '#EEF2FF',
          dark: '#4338CA',
        },
        violet: {
          DEFAULT: '#7C3AED',
        },
        ink: {
          light: '#0A0A0B',
          dark: '#FAFAFA',
        },
        muted: {
          light: '#6B7280',
          dark: '#9CA3AF',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
        'glow': 'radial-gradient(60% 60% at 50% 0%, rgba(79,70,229,0.16) 0%, rgba(79,70,229,0) 100%)',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(10,10,11,0.04), 0 8px 24px -8px rgba(10,10,11,0.08)',
        'soft-dark': '0 1px 2px rgba(0,0,0,0.3), 0 8px 24px -8px rgba(0,0,0,0.5)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
      },
    },
  },
  plugins: [],
}

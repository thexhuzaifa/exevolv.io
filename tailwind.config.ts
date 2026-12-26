import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          // Brand green, tuned so every step from 700 up passes 4.5:1 on white,
          // and 300 passes 4.5:1 on the dark background. Text uses 700+ (light) or 300 (dark).
          50: '#EEF7EF',
          100: '#D3EBD6',
          200: '#A9D8AF',
          300: '#7CC386',
          400: '#4FAE5D',
          500: '#2F9A41',
          600: '#23873A',
          700: '#1B7433',
          800: '#165F2B',
          900: '#0F4720',
          DEFAULT: '#1B7F3B',
        },
        accent: {
          light: '#7CC386',
          DEFAULT: '#2F9A41',
          dark: '#1B7433',
        },
        dark: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#EEEEEE',
          300: '#E0E0E0',
          400: '#BDBDBD',
          500: '#6B6B6B',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121',
          950: '#121212',
        }
      },
      fontSize: {
        // Smallest text on the site is 13px, never 12px
        xs: ['0.8125rem', { lineHeight: '1.25rem' }],
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'fade-up': 'fadeUp 0.5s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 4s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config

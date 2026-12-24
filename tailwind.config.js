/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Exact sampled brand palette from the official Yugantar Technologies logo
        yt: {
          ink: '#010C1B',
          deep: '#021226',
          navy: '#032249',
          surface: '#052A59',
          card: '#042246',
          azure: '#0679CE',
          azureLight: '#2898EC',
          orange: '#F29619',
          orangeLight: '#FBA93B',
        },
        obsidian: {
          950: '#010C1B',
          900: '#021226',
          850: '#031A38',
          800: '#042246',
          700: '#083264',
        },
        navy: {
          950: '#010C1B',
          900: '#032249',
          800: '#052C5C',
          700: '#0A3B75',
          600: '#124B8E',
          500: '#1E61AD',
        },
        accent: {
          DEFAULT: '#0679CE',
          deep: '#0560A6',
          hover: '#2898EC',
          light: '#5EB4F5',
          soft: '#EDF6FD',
          border: '#B8DCF8',
        },
        orange: {
          brand: '#F29619',
          hover: '#E0830B',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.055em',
        editorial: '-0.03em',
      },
      boxShadow: {
        card: '0 1px 2px rgba(1, 12, 27, 0.25), 0 14px 36px -14px rgba(1, 12, 27, 0.55)',
        elevated: '0 24px 60px -20px rgba(1, 12, 27, 0.65)',
        glow: '0 0 60px -15px rgba(6, 121, 206, 0.38)',
      },
    },
  },
  plugins: [],
};

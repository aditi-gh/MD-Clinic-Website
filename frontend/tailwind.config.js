import typography from '@tailwindcss/typography';
import containerQueries from '@tailwindcss/container-queries';
import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['index.html', 'src/**/*.{js,ts,jsx,tsx,html,css}'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Lora', 'Georgia', 'serif'],
      },
      colors: {
        border: 'oklch(var(--border))',
        input: 'oklch(var(--input))',
        ring: 'oklch(var(--ring) / <alpha-value>)',
        background: 'oklch(var(--background))',
        foreground: 'oklch(var(--foreground))',
        primary: {
          DEFAULT: 'oklch(var(--primary) / <alpha-value>)',
          foreground: 'oklch(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'oklch(var(--secondary) / <alpha-value>)',
          foreground: 'oklch(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'oklch(var(--destructive) / <alpha-value>)',
          foreground: 'oklch(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'oklch(var(--muted) / <alpha-value>)',
          foreground: 'oklch(var(--muted-foreground) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'oklch(var(--accent) / <alpha-value>)',
          foreground: 'oklch(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'oklch(var(--popover))',
          foreground: 'oklch(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'oklch(var(--card))',
          foreground: 'oklch(var(--card-foreground))',
        },
        chart: {
          1: 'oklch(var(--chart-1))',
          2: 'oklch(var(--chart-2))',
          3: 'oklch(var(--chart-3))',
          4: 'oklch(var(--chart-4))',
          5: 'oklch(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'oklch(var(--sidebar))',
          foreground: 'oklch(var(--sidebar-foreground))',
          primary: 'oklch(var(--sidebar-primary))',
          'primary-foreground': 'oklch(var(--sidebar-primary-foreground))',
          accent: 'oklch(var(--sidebar-accent))',
          'accent-foreground': 'oklch(var(--sidebar-accent-foreground))',
          border: 'oklch(var(--sidebar-border))',
          ring: 'oklch(var(--sidebar-ring))',
        },
        // Custom clinic palette
        teal: {
          50:  'oklch(0.97 0.02 195)',
          100: 'oklch(0.93 0.04 195)',
          200: 'oklch(0.86 0.07 195)',
          300: 'oklch(0.76 0.10 195)',
          400: 'oklch(0.64 0.12 195)',
          500: 'oklch(0.54 0.12 195)',
          600: 'oklch(0.46 0.11 195)',
          700: 'oklch(0.38 0.09 195)',
          800: 'oklch(0.30 0.07 195)',
          900: 'oklch(0.22 0.05 195)',
          950: 'oklch(0.15 0.04 195)',
        },
        gold: {
          50:  'oklch(0.97 0.03 80)',
          100: 'oklch(0.93 0.06 80)',
          200: 'oklch(0.87 0.10 78)',
          300: 'oklch(0.82 0.13 76)',
          400: 'oklch(0.76 0.15 74)',
          500: 'oklch(0.70 0.15 72)',
          600: 'oklch(0.62 0.14 70)',
          700: 'oklch(0.52 0.12 68)',
          800: 'oklch(0.42 0.10 66)',
          900: 'oklch(0.32 0.08 64)',
        },
        warm: {
          50:  'oklch(0.98 0.005 85)',
          100: 'oklch(0.96 0.008 85)',
          200: 'oklch(0.92 0.012 85)',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        xl: 'calc(var(--radius) + 4px)',
        '2xl': 'calc(var(--radius) + 8px)',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgba(0,0,0,0.05)',
        clinic: '0 2px 16px 0 rgba(15, 80, 80, 0.07), 0 1px 4px 0 rgba(15, 80, 80, 0.04)',
        float: '0 8px 24px 0 rgba(180, 120, 20, 0.35), 0 2px 8px 0 rgba(180, 120, 20, 0.2)',
        'float-hover': '0 12px 32px 0 rgba(180, 120, 20, 0.45), 0 4px 12px 0 rgba(180, 120, 20, 0.25)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [typography, containerQueries, animate],
};

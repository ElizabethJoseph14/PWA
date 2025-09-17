/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: 'var(--color-border)', // subtle warm gray
        input: 'var(--color-input)', // warm white
        ring: 'var(--color-ring)', // warm saddle brown
        background: 'var(--color-background)', // warm white
        foreground: 'var(--color-foreground)', // rich charcoal
        primary: {
          DEFAULT: 'var(--color-primary)', // warm saddle brown
          foreground: 'var(--color-primary-foreground)', // warm white
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', // soft tan
          foreground: 'var(--color-secondary-foreground)', // rich charcoal
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', // muted coral red
          foreground: 'var(--color-destructive-foreground)', // warm white
        },
        muted: {
          DEFAULT: 'var(--color-muted)', // subtle warm gray
          foreground: 'var(--color-muted-foreground)', // medium gray
        },
        accent: {
          DEFAULT: 'var(--color-accent)', // calming steel blue
          foreground: 'var(--color-accent-foreground)', // warm white
        },
        popover: {
          DEFAULT: 'var(--color-popover)', // warm white
          foreground: 'var(--color-popover-foreground)', // rich charcoal
        },
        card: {
          DEFAULT: 'var(--color-card)', // warm white
          foreground: 'var(--color-card-foreground)', // rich charcoal
        },
        success: {
          DEFAULT: 'var(--color-success)', // forest green
          foreground: 'var(--color-success-foreground)', // warm white
        },
        warning: {
          DEFAULT: 'var(--color-warning)', // gentle goldenrod
          foreground: 'var(--color-warning-foreground)', // rich charcoal
        },
        error: {
          DEFAULT: 'var(--color-error)', // muted coral red
          foreground: 'var(--color-error-foreground)', // warm white
        },
      },
      fontFamily: {
        'heading': ['Crimson Text', 'serif'],
        'body': ['Source Sans 3', 'sans-serif'],
        'caption': ['Inter', 'sans-serif'],
        'data': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      boxShadow: {
        'gentle-sm': '0 1px 2px var(--shadow-color)',
        'gentle': '0 2px 4px var(--shadow-color)',
        'gentle-lg': '0 4px 8px var(--shadow-color)',
      },
      borderRadius: {
        'gentle-sm': '4px',
        'gentle': '6px',
        'gentle-lg': '8px',
      },
      animation: {
        'breathe': 'breathe 3s ease-in-out infinite',
        'celebrate': 'celebrate-particle 0.6s ease-out',
      },
      transitionTimingFunction: {
        'gentle': 'cubic-bezier(0.4, 0.0, 0.2, 1)',
      },
      transitionDuration: {
        'gentle': '300ms',
        'breathing': '400ms',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      zIndex: {
        '60': '60',
        '100': '100',
        '110': '110',
        '150': '150',
        '200': '200',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwindcss-animate'),
  ],
}
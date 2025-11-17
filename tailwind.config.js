import plugin from 'tailwindcss/plugin'


const palette = {
  primary: '#A259FF',
  'primary-50': '#F4EAFF',
  'primary-100': '#E5C9FF',
  'primary-200': '#D3A5FF',
  secondary: '#FF6250',
  accent: '#00C2FF',
  highlight: '#5CFF82',
  background: '#090B1A',
  foreground: '#111326',
  surface: '#161A32',
  'panel-dark': '#1E2348',
  'panel-darker': '#0A0C1A',
  muted: '#9CA3BC',
  'text-primary': '#F9FAFB',
  'text-secondary': '#B5B9D6',
  success: '#34D399',
  warning: '#FBBF24',
  danger: '#F87171'
};





const designTokens = {
  fonts: {
    main: ['"Inter"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
    secondary: ['"DM Sans"', '"Inter"', 'system-ui', 'sans-serif']
  },

  radius: {
    xs: '4px',
    sm: '8px',
    base: '14px',
    lg: '22px',
    full: '999px'
  },

  shadows: {
    soft: '0 10px 25px rgba(0,0,0,0.08)',
    medium: '0 18px 45px rgba(0,0,0,0.12)',
    strong: '0 30px 85px rgba(0,0,0,0.18)'
  },

  transitions: {
    default: 'all 200ms ease',
    fast: 'all 120ms ease-out',
    smooth: 'all 320ms cubic-bezier(0.3, 0.8, 0.25, 1)'
  },

  gradients: {
    hero: 'linear-gradient(135deg, #fafafa 0%, #f2f4ff 45%, #e8ecff 100%)',
    accent: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
    soft: 'linear-gradient(180deg, #ffffff, #f2f3f7)'
  },

  spacing: {
    gutter: '1.65rem',
    section: '4.25rem',
    sectionLg: '6.25rem',
    cardPadding: '1.35rem',
    container: 'max-width: 1280px'
  }
};


/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ...palette,
        primary: palette.primary,
        secondary: palette.secondary,
        accent: palette.accent,
        highlight: palette.highlight,
        background: palette.background,
        foreground: palette.foreground,
        surface: palette.surface,
        muted: palette.muted,
        success: palette.success,
        warning: palette.warning,
        danger: palette.danger,
        charcoal: palette.background,
        white: palette['text-primary'],
        black: '#05060d'
      },
      fontFamily: {
        main: designTokens.fonts.main,
        secondary: designTokens.fonts.secondary
      },
      borderRadius: {
        ui: designTokens.radius.base,
        'ui-lg': designTokens.radius.lg,
        'ui-full': designTokens.radius.full
      },
      boxShadow: {
        soft: designTokens.shadows.soft,
        medium: designTokens.shadows.medium,
        strong: designTokens.shadows.strong
      },
      backgroundImage: {
        'gradient-hero': designTokens.gradients.hero,
        'gradient-accent': designTokens.gradients.accent
      },
      spacing: {
        gutter: designTokens.spacing.gutter,
        section: designTokens.spacing.section
      }
    }
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        '.transition-default': {
          transition: designTokens.transitions.default
        },
        '.transition-fast': {
          transition: designTokens.transitions.fast
        },
        '.transition-smooth': {
          transition: designTokens.transitions.smooth
        },
        '.text-primary': {
          color: palette['text-primary']
        },
        '.text-secondary': {
          color: palette['text-secondary']
        },
        '.bg-surface': {
          backgroundColor: palette.surface
        },
        '.bg-foreground': {
          backgroundColor: palette.foreground
        },
        '.bg-panel-dark': {
          backgroundColor: palette['panel-dark']
        },
        '.bg-panel-darker': {
          backgroundColor: palette['panel-darker']
        }
      })
    })
  ]
}
